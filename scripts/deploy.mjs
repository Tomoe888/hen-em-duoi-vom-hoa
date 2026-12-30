import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { extname } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { types } from './types.mjs';

const origin = 'https://elysiaedenstory.dpdns.org';
const endpoint = origin + '/api/release';
const env = process.env;
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const web = new URL('../web/', import.meta.url);
const files = Object.create(null);
const blobs = new Map();

for (const entry of await readdir(web, { recursive: true, withFileTypes: true })) {
  if (entry.isSymbolicLink()) throw Error('Symlink in web/: ' + entry.name);
}
for (const name of (await readdir(web, { recursive: true })).sort()) {
  if (!types[extname(name)]) continue;
  const path = name.replaceAll('\\', '/');
  if (!/^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.[a-z0-9]+$/.test(path))
    throw Error('Use simple ASCII asset names: ' + path);
  const bytes = await readFile(new URL(path, web));
  if (bytes.length > 8000000) throw Error('Asset larger than 8 MB: ' + path);
  const digest = sha256(bytes);
  files[path] = digest;
  blobs.set(digest, bytes);
}
const index = await readFile(new URL('index.html', web), 'utf8');
for (const [, file] of index.matchAll(/\b(?:src|href)="([^"#/:?]+(?:\/[^"#:?]+)*)"/g)) {
  if (!files[file]) throw Error('Missing file: ' + file);
}
if (process.argv.includes('--check')) {
  for (const path of Object.keys(files)) {
    if (path.endsWith('.js')) execFileSync(process.execPath, ['--check', 'web/' + path], {
      cwd: new URL('../', import.meta.url), stdio: 'inherit'
    });
  }
  console.log('Ready to publish ' + Object.keys(files).length + ' web assets.');
  process.exit(0);
}
if (env.GITHUB_REPOSITORY !== 'Tomoe888/hen-em-duoi-vom-hoa' || env.GITHUB_REF !== 'refs/heads/main' ||
    env.GITHUB_EVENT_NAME !== 'push' || !env.ACTIONS_ID_TOKEN_REQUEST_TOKEN) {
  throw Error('Publish only from GitHub Actions on main.');
}

class PublishError extends Error {
  constructor(status, reason) {
    super('Publish: ' + status + ' ' + reason);
    this.status = status;
    this.reason = reason;
  }
}
const run = Number(env.GITHUB_RUN_NUMBER);
if (!Number.isSafeInteger(run) || run < 1) throw Error('Missing workflow run number.');
const stale = 'newer version already published';

// The identity token is bound to a single message. Never log it or persist it.
async function send(payload) {
  const body = JSON.stringify(payload);
  const url = new URL(env.ACTIONS_ID_TOKEN_REQUEST_URL);
  url.searchParams.set('audience', endpoint + '#' + sha256(body));
  const proof = await fetch(url, {
    headers: { Authorization: 'Bearer ' + env.ACTIONS_ID_TOKEN_REQUEST_TOKEN },
    signal: AbortSignal.timeout(20000), redirect: 'error'
  });
  if (!proof.ok) throw Error('GitHub identity service: ' + proof.status);
  const { value } = await proof.json();
  const response = await fetch(endpoint, {
    method: 'POST', body, redirect: 'error', signal: AbortSignal.timeout(60000),
    // Keep "Token" in the header name so Workers Logs masks the OIDC value.
    headers: { 'Content-Type': 'application/json', 'X-Game-Token': value }
  });
  if (!response.ok) {
    const reason = await response.json().catch(() => ({}));
    throw new PublishError(response.status, reason.error ?? 'unexpected response');
  }
  return response.json();
}
async function retry(operation) {
  for (let n = 0; ; n++) {
    try { return await operation(); }
    catch (e) {
      // Another publish won the conditional write. A new request reads the
      // current ETag and compares run numbers before trying to advance it.
      const conflict = e.status === 409 && e.reason === 'release changed';
      if (n === 3 || (e.status >= 400 && e.status < 500 && !conflict)) throw e;
      console.warn(e.message);
      await delay(1000 * 2 ** n + Math.random() * 500);
    }
  }
}
async function getLive() {
  const res = await fetch(endpoint, { redirect: 'error', signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new PublishError(res.status, 'get release');
  const live = await res.json();
  if (run < live.run) throw new PublishError(409, stale);
  return live;
}

async function publish() {
  const previous = await retry(getLive);
  const known = new Set(Object.values(previous.files));
  let batch = {}, size = 0;
  async function flush() {
    if (!size && !Object.keys(batch).length) return;
    await retry(() => send({ upload: batch }));
    console.log('Uploaded ' + Object.keys(batch).length + ' assets (' + size + ' bytes)');
    batch = {};
    size = 0;
  }
  for (const [digest, bytes] of blobs) {
    if (known.has(digest)) continue;
    if (size + bytes.length > 3000000 || Object.keys(batch).length >= 24) await flush();
    batch[digest] = bytes.toString('base64');
    size += bytes.length;
  }
  await flush();
  const release = await retry(() => send({ files }));
  if (release.sha !== env.GITHUB_SHA) throw Error('Unexpected release.');
  await retry(async () => {
    const live = await getLive();
    if (live.sha !== release.sha || live.run !== run) throw Error('Waiting for the release manifest.');
    const html = await fetch(origin + '/', { signal: AbortSignal.timeout(15000), redirect: 'error' });
    if (!html.ok || !(await html.text()).includes('/_game/' + release.sha + '/game.js'))
      throw Error('New release not visible on public domain yet.');
    const response = await fetch(origin + '/_game/' + release.sha + '/game.js', { signal: AbortSignal.timeout(15000) });
    if (!response.ok || sha256(new Uint8Array(await response.arrayBuffer())) !== files['game.js'])
      throw Error('Public game.js does not match the commit.');
  });
  console.log('Live at ' + origin + ' · ' + release.sha + ' · run ' + run);
}

try {
  await publish();
} catch (e) {
  if (e.status !== 409 || e.reason !== stale) throw e;
  console.log('::notice::A newer release superseded run ' + run + '. Keeping the newer version.');
}
