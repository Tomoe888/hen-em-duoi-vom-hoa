const apiHeaders = {
  'Cache-Control': 'no-store',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

function json(value, status = 200) {
  return Response.json(value, { status, headers: apiHeaders });
}

function validCode(code, film) {
  const pattern = film ? /^HEVH2-(?:0|[1-9]\d{0,2})-[01]{0,7}$/ : /^HEVH1-(?:0|[1-9]\d?)-[01]{0,4}$/;
  return typeof code === 'string' && pattern.test(code);
}

async function readInput(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const data = new Uint8Array(1024);
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    if (length + value.length > data.length) {
      await reader.cancel();
      return null;
    }
    data.set(value, length);
    length += value.length;
  }
  try {
    return JSON.parse(new TextDecoder().decode(data.subarray(0, length)));
  } catch {
    return null;
  }
}

async function journal(request, url, db) {
  // Sites sets these identity headers after authenticating browser requests.
  const account = request.headers.get('oai-authenticated-user-id');
  if (!account) return json({ error: 'sign-in' }, 401);
  // An open tab from an earlier release must never overwrite a new story.
  const film = url.searchParams.get('story') === '2';
  const saveKey = (film ? 'HEVH2:' : 'HEVH1:') + account;
  if (request.method === 'GET') {
    const row = await db.prepare('SELECT code, revision FROM journal_saves WHERE user_id = ?')
      .bind(saveKey).first();
    const email = request.headers.get('oai-authenticated-user-email');
    return json({ account, email, code: row?.code ?? null, revision: row?.revision ?? 0 });
  }
  if (request.method !== 'PUT') {
    return new Response(null, { status: 405, headers: { ...apiHeaders, Allow: 'GET, PUT' } });
  }
  if (request.headers.get('Origin') !== url.origin ||
      !request.headers.get('Content-Type')?.startsWith('application/json')) {
    return json({ error: 'origin' }, 403);
  }
  const input = await readInput(request);
  if (!input || input.account !== account || !validCode(input.code, film) ||
      !Number.isSafeInteger(input.revision) || input.revision < 0) return json({ error: 'save' }, 400);
  const write = input.revision === 0
    ? db.prepare('INSERT INTO journal_saves (user_id, code, revision) VALUES (?, ?, 1) ON CONFLICT(user_id) DO NOTHING RETURNING revision')
      .bind(saveKey, input.code)
    : db.prepare('UPDATE journal_saves SET code = ?, revision = revision + 1 WHERE user_id = ? AND revision = ? RETURNING revision')
      .bind(input.code, saveKey, input.revision);
  const saved = await write.first();
  if (!saved) return json({ error: 'changed' }, 409);
  return json(saved);
}

const bundlePrefix = '/_bundle/' + bundleId + '/';
function bundledFile(request, path, pinned = false) {
  if (!Object.hasOwn(assets, path)) {
    return new Response('Không tìm thấy trang.', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
  const asset = assets[path];
  const html = path.endsWith('.html');
  const headers = {
    'Content-Type': asset.type,
    'Cache-Control': html ? 'no-store' : pinned ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff'
  };
  if (!html) {
    headers.ETag = asset.etag;
    if (request.headers.get('If-None-Match') === asset.etag) return new Response(null, { status: 304, headers });
  }
  if (request.method === 'HEAD') return new Response(null, { headers });
  const bytes = bytesOf(asset.encoded);
  return new Response(html
    ? pinPage(decoder.decode(bytes), bundlePrefix, file => Object.hasOwn(assets, '/' + file))
    : bytes, { headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/release') {
      if (!env.BUCKET) return reply(503, { error: 'storage unavailable' });
      try { return await release(request, env.BUCKET); }
      catch { return reply(503, { error: 'release unavailable' }); }
    }
    if (url.pathname === '/api/journal') {
      try {
        return await journal(request, url, env.DB);
      } catch {
        return json({ error: 'unavailable' }, 503);
      }
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    const path = url.pathname === '/' ? '/index.html' : url.pathname;
    // These URLs must never consult live storage, even after it recovers.
    if (path.startsWith('/_bundle/')) {
      if (!path.startsWith(bundlePrefix)) return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
      return bundledFile(request, path.slice(bundlePrefix.length - 1), true);
    }
    if (env.BUCKET && path !== '/don-ban-cu.html') {
      try {
        const response = await releasedFile(request, env.BUCKET, path);
        if (response) return response;
      } catch {
        // Only a fresh page may switch to the bundled release.
        if (path.startsWith('/_game/') || !path.endsWith('.html')) {
          return new Response(null, { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '5' } });
        }
      }
    }
    return bundledFile(request, path);
  },
};
