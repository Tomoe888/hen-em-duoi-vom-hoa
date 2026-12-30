// The Sites worker is the trust boundary. Only static web files are released
// by Actions. Server code, identity headers and DB access stay on Sites.
const issuer = 'https://token.actions.githubusercontent.com';
const repo = 'Tomoe888/hen-em-duoi-vom-hoa';
const workflow = repo + '/.github/workflows/publish.yml@refs/heads/main';
const audience = 'https://elysiaedenstory.dpdns.org/api/release#';
const contentsKey = hash => 'game/files/' + hash;
const versionKey = sha => 'game/commits/' + sha;
const liveKey = 'game/live';
const decoder = new TextDecoder();
const hexDigest = async bytes => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes)),
  b => b.toString(16).padStart(2, '0')).join('');
const bytesOf = base64 => Uint8Array.from(atob(base64), c => c.charCodeAt(0));
const decodePart = part => JSON.parse(decoder.decode(bytesOf(part.replaceAll('-', '+').replaceAll('_', '/'))));
const pathPattern = /^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.[a-z0-9]+$/;
const shaPattern = /^[0-9a-f]{40}$/;
const digestPattern = /^[0-9a-f]{64}$/;
const mime = path => assetTypes['.' + path.split('.').pop()];
const reply = (status, value) => Response.json(value, { status, headers: { 'Cache-Control': 'no-store' } });

let keyCache;
async function verifyAction(jwt) {
  if (!jwt || jwt.length > 14000) return;
  const parts = jwt.split('.');
  if (parts.length !== 3) return;
  const [header, payload, signature] = parts;
  const { kid, alg } = decodePart(header);
  const c = decodePart(payload);
  const now = Date.now() / 1000;
  if (alg !== 'RS256' || typeof kid !== 'string' || c.iss !== issuer ||
      c.repository !== repo || c.repository_id !== '1508355687' || c.repository_owner_id !== '153929345' ||
      c.ref !== 'refs/heads/main' || c.event_name !== 'push' || c.workflow_ref !== workflow ||
      !shaPattern.test(c.sha) || c.workflow_sha !== c.sha ||
      typeof c.aud !== 'string' || !c.aud.startsWith(audience) || !digestPattern.test(c.aud.slice(audience.length)) ||
      !Number.isSafeInteger(+c.run_number) || +c.run_number < 1 ||
      !(Number.isFinite(c.exp) && c.exp > now && c.nbf <= now + 30 && c.iat <= now + 30 && c.iat > now - 600)) return;

  // Trust only GitHub's fixed JWKS endpoint. Never choose a URL from a JWT.
  if (!keyCache || keyCache.until < now || (!keyCache.keys.some(k => k.kid === kid) && keyCache.refresh < now)) {
    const response = await fetch(issuer + '/.well-known/jwks', { redirect: 'error' });
    if (!response.ok) throw new Error('key service');
    keyCache = { keys: (await response.json()).keys, until: now + 900, refresh: now + 30 };
  }
  const jwk = keyCache.keys.find(k => k.kid === kid && k.kty === 'RSA' && (!k.use || k.use === 'sig'));
  if (!jwk) return;
  const rsa = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
  const key = await crypto.subtle.importKey('jwk', jwk, rsa, false, ['verify']);
  const sig = bytesOf(signature.replaceAll('-', '+').replaceAll('_', '/'));
  if (await crypto.subtle.verify(rsa, key, sig, new TextEncoder().encode(header + '.' + payload))) return c;
}

async function release(request, bucket) {
  if (request.method === 'GET') {
    const live = await bucket.get(liveKey);
    return reply(200, live ? await live.json() : { sha: null, run: 0, files: {} });
  }
  if (request.method !== 'POST') return reply(405, { error: 'method' });
  let claims;
  // Workers Logs masks values for header names containing "token".
  try { claims = await verifyAction(request.headers.get('X-Game-Token')); }
  catch (e) {
    if (!(e instanceof SyntaxError || e.name === 'InvalidCharacterError')) return reply(503, { error: 'key verification' });
  }
  if (!claims) return reply(401, { error: 'GitHub Actions identity required' });
  if (+request.headers.get('Content-Length') > 12000000) return reply(413, { error: 'size' });
  const body = await request.arrayBuffer();
  if (audience + await hexDigest(body) !== claims.aud) return reply(403, { error: 'digest' });

  const data = JSON.parse(decoder.decode(body));
  const live = await bucket.get(liveKey);
  const previous = live && await live.json();
  const run = Number(claims.run_number);
  if (previous && run <= previous.run) {
    if (previous.sha === claims.sha) return reply(200, { sha: claims.sha });
    return reply(409, { error: 'newer version already published' });
  }

  // Chunks can arrive in any order. Content-addressed objects cannot replace
  // another version's bytes. Nothing is live until the final compare-and-swap.
  if (data.upload) {
    const chunk = Object.entries(data.upload);
    if (!chunk.length || chunk.length > 32) return reply(400, { error: 'batch size' });
    for (const [hash, encoded] of chunk) {
      const bytes = bytesOf(encoded);
      if (await hexDigest(bytes) !== hash) return reply(400, { error: 'content mismatch' });
      await bucket.put(contentsKey(hash), bytes, { sha256: hash });
    }
    return reply(200, { received: chunk.length });
  }

  const files = data.files;
  if (!files?.['index.html'] || !files['game.js'] || !files['story.js'] || Object.keys(files).length > 500)
    return reply(400, { error: 'incomplete game' });
  const known = new Set(Object.values(previous?.files ?? {}));
  const missing = new Set();
  for (const [path, hash] of Object.entries(files)) {
    if (!pathPattern.test(path) || !mime(path) || !digestPattern.test(hash)) return reply(400, { error: 'invalid file' });
    if (!known.has(hash)) missing.add(hash);
  }
  const checks = [...missing];
  for (let i = 0; i < checks.length; i += 5) {
    const results = await Promise.all(checks.slice(i, i+5).map(hash => bucket.head(contentsKey(hash))));
    if (results.some(r => !r)) return reply(422, { error: 'missing upload' });
  }

  const manifest = JSON.stringify({ sha: claims.sha, run, files });
  await bucket.put(versionKey(claims.sha), manifest);
  const onlyIf = live ? { etagMatches: live.etag } : new Headers({ 'If-None-Match': '*' });
  const saved = await bucket.put(liveKey, manifest, { onlyIf });
  if (!saved) return reply(409, { error: 'release changed' });
  return reply(200, { sha: claims.sha });
}

// Keep fragments, external links and account routes intact. Stylesheets and
// scripts resolve their own relative assets under this same version prefix.
function pinPage(page, prefix, hasFile) {
  return page.replace(/(\s(?:src|href)\s*=\s*)(["'])(?:\.\/|\/)?([^"'?#]+)([?#][^"']*)?\2/gi,
    (original, attr, quote, file, suffix) => hasFile(file)
      ? attr + quote + prefix + file + (suffix ?? '') + quote : original);
}

async function releasedFile(request, bucket, path) {
  const pinned = /^\/_game\/([0-9a-f]{40})\/(.+)$/.exec(path);
  const name = pinned ? pinned[2] : path.slice(1);
  if (!pathPattern.test(name) || !mime(name)) return;
  const key = pinned ? versionKey(pinned[1]) : liveKey;
  const entry = await bucket.get(key);
  if (!entry) return;
  const { sha, files } = await entry.json();
  const hash = files[name];
  if (!hash) return new Response('File not found', { status: 404 });
  const html = name.endsWith('.html');
  const tag = '"' + (html ? sha : hash) + '"';
  const headers = {
    'Content-Type': mime(name), 'ETag': tag, 'X-Game-Commit': sha, 'X-Content-Type-Options': 'nosniff',
    'Cache-Control': pinned ? 'public, max-age=31536000, immutable' : 'no-cache, must-revalidate',
  };
  if (request.headers.get('If-None-Match') === tag) return new Response(null, { status: 304, headers });
  if (request.method === 'HEAD') return new Response(null, { headers });
  const local = assets['/' + name];
  const bundled = local?.etag === '"' + hash + '"';
  const object = bundled ? null : await bucket.get(contentsKey(hash));
  if (!bundled && !object) throw new Error('missing asset');
  if (!html) return new Response(bundled ? bytesOf(local.encoded) : object.body, { headers });
  // Pin script/style URLs so an in-flight page cannot mix two releases.
  // Do not set <base>: it breaks SVG fragment links and account navigation.
  const page = bundled ? decoder.decode(bytesOf(local.encoded)) : await object.text();
  const pinnedPage = pinPage(page, '/_game/' + sha + '/', file => Object.hasOwn(files, file));
  return new Response(pinnedPage, { headers });
}
