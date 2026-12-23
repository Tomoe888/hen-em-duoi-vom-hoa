// Run after build.mjs. No external requests, hosted storage or real OIDC tokens.
import assert from 'node:assert/strict';
import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import worker from '../dist/server/index.js';

const base = 'https://elysiaedenstory.dpdns.org';
const route = base + '/api/release';
const issuer = 'https://token.actions.githubusercontent.com';
const repository = 'Tomoe888/hen-em-duoi-vom-hoa';
const sha = 'a'.repeat(40);
const data = new Map();
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const bucket = {
  async put(key, value, opts = {}) {
    const old = data.get(key);
    if (opts.onlyIf instanceof Headers && old) return null;
    if (opts.onlyIf?.etagMatches && opts.onlyIf.etagMatches !== old?.etag) return null;
    if (opts.sha256) assert.equal(opts.sha256, digest(value));
    const response = { etag: digest(value), body: value,
      text: () => Buffer.from(value).toString(), json: () => JSON.parse(value) };
    data.set(key, response);
    return response;
  },
  get: key => data.get(key),
  head: key => data.has(key)
};
const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const json64 = x => Buffer.from(JSON.stringify(x)).toString('base64url');
const proof = (aud, extra = {}) => {
  const now = Math.floor(Date.now() / 1000);
  const header = json64({ alg: 'RS256', kid: 'test' });
  const body = json64({ iss: issuer, iat: now, nbf: now, exp: now+300, repository, repository_id:'1508355687',
    repository_owner_id:'153929345', event_name:'push', ref:'refs/heads/main',
    workflow_ref: repository+'/.github/workflows/publish.yml@refs/heads/main',
    run_number:'2', sha, workflow_sha:sha, aud, ...extra });
  const input = header + '.' + body;
  return input + '.' + sign('RSA-SHA256', Buffer.from(input), privateKey).toString('base64url');
};
const api = (body, token) => fetch(route, { method:'POST', body, headers:{ 'X-Game-Proof': token } });
globalThis.fetch = async (url, options) => {
  const u = new URL(url);
  if (u.href === issuer + '/.well-known/jwks') {
    return Response.json({ keys: [{...publicKey.export({format:'jwk'}), kid:'test'}] });
  }
  if (u.origin === 'https://test.invalid') return Response.json({value:proof(u.searchParams.get('audience'))});
  assert.equal(u.origin, base);
  return worker.fetch(new Request(u,options), { BUCKET: bucket });
};

const msg = '{"upload":{}}';
const audience = route + '#' + digest(msg);
assert.equal((await fetch(base)).status, 200);
assert.equal((await api(msg, '')).status, 401);
for (const override of [{ref:'refs/heads/dev'}, {event_name:'pull_request'}, {repository_id:'2'},
  {workflow_ref:'other'}, {exp:1}, {workflow_sha:'0'.repeat(40)}]) {
  assert.equal((await api(msg, proof(audience, override))).status, 401);
}
assert.equal((await api(msg, proof(audience).slice(0,-8)+'AAAAAAAA')).status, 401);
assert.equal((await api(msg+' ', proof(audience))).status, 403);
const bad = 'b'.repeat(64);
const incomplete = JSON.stringify({files:{'index.html':bad, 'game.js':bad, 'story.js':bad}});
assert.equal((await api(incomplete, proof(route+'#'+digest(incomplete)))).status, 422);
assert.equal(data.has('game/live'), false);
Object.assign(process.env, {
  GITHUB_REPOSITORY:repository, GITHUB_EVENT_NAME:'push', GITHUB_REF:'refs/heads/main',
  GITHUB_SHA:sha, GITHUB_RUN_NUMBER:'2', ACTIONS_ID_TOKEN_REQUEST_URL:'https://test.invalid/',
  ACTIONS_ID_TOKEN_REQUEST_TOKEN:'test'
});
const log = console.log;
try {
  console.log = (...args) => log('[simulation]', ...args);
  await import('./deploy.mjs');
} finally {
  console.log = log;
}
const first = await (await fetch(route)).json();
assert.equal(first.sha, sha);
for (const [name,hash] of Object.entries(first.files)) {
  const res = await fetch(base+'/_game/'+sha+'/'+name);
  assert.equal(res.status,200,name);
  if (!name.endsWith('.html')) assert.equal(digest(Buffer.from(await res.arrayBuffer())),hash,name);
}
const next = 'd'.repeat(40);
const post = (x, run) => {
  const body = JSON.stringify(x);
  return api(body,proof(route+'#'+digest(body),{sha:next, workflow_sha:next,run_number:String(run)}));
};
assert.equal((await post({files:first.files}, 1)).status,409);
const change = 'console.log("updated");';
const hash = digest(change);
assert.equal((await post({upload:{[hash]:Buffer.from(change).toString('base64')}},3)).status,200);
assert.equal((await (await fetch(route)).json()).sha,sha);
assert.equal((await post({files:{...first.files,'game.js':hash}},3)).status,200);
assert.equal(await (await fetch(base+'/game.js')).text(),change);
assert.notEqual(await (await fetch(base+'/_game/'+sha+'/game.js')).text(),change);
assert.equal((await fetch(base+'/api/journal?story=2')).status,401);
console.log('PASS mock releases: authentication, missing files, atomic switch, pinned reads, stale run and journal isolation.');
