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
const dispatch = (url, options) => worker.fetch(new Request(url, options), { BUCKET: bucket });
const api = (body, token, header = 'X-Game-Token') =>
  dispatch(route, { method:'POST', body, headers:{ [header]: token } });
globalThis.fetch = async (url, options) => {
  const u = new URL(url);
  if (u.href === issuer + '/.well-known/jwks') {
    return Response.json({ keys: [{...publicKey.export({format:'jwk'}), kid:'test'}] });
  }
  if (u.origin === 'https://test.invalid') {
    const { GITHUB_SHA: id, GITHUB_RUN_NUMBER: run_number } = process.env;
    return Response.json({value:proof(u.searchParams.get('audience'),{sha:id,workflow_sha:id,run_number})});
  }
  assert.equal(u.origin, base);
  if (u.href === route && options?.method === 'POST') {
    const headers = new Headers(options.headers);
    assert.ok(headers.get('X-Game-Token'));
    assert.equal(headers.has('X-Game-Proof'), false);
  }
  return dispatch(u, options);
};

const msg = '{"upload":{}}';
const audience = route + '#' + digest(msg);
assert.equal((await fetch(base)).status, 200);
assert.equal((await api(msg, '')).status, 401);
assert.equal((await api(msg, proof(audience), 'X-Game-Proof')).status, 401);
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
async function simulate(run) {
  process.env.GITHUB_SHA = run === 2 ? sha : run.toString(16).padStart(40, '0');
  process.env.GITHUB_RUN_NUMBER = String(run);
  try {
    console.log = (...args) => log('[simulation]', ...args);
    await import('./deploy.mjs?run=' + run);
  } finally {
    console.log = log;
  }
}
await simulate(2);
const first = await (await fetch(route)).json();
assert.equal(first.sha, sha);
for (const [name,hash] of Object.entries(first.files)) {
  const res = await fetch(base+'/_game/'+sha+'/'+name);
  assert.equal(res.status,200,name);
  if (!name.endsWith('.html')) assert.equal(digest(Buffer.from(await res.arrayBuffer())),hash,name);
}
const next = 'd'.repeat(40);
const post = (x, run, id = next) => {
  const body = JSON.stringify(x);
  return api(body,proof(route+'#'+digest(body),{sha:id, workflow_sha:id,run_number:String(run)}));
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

// Only the HTML request loses storage. All its dependencies must keep loading
// from the bundled version after recovery, even with a different live game.js.
const normalGet = bucket.get;
let reads = 0;
bucket.get = key => {
  reads++;
  if (reads === 1) throw Error('Temporary storage outage');
  return normalGet(key);
};
const fallback = await fetch(base, { headers:{'If-None-Match':'"' + first.files['index.html'] + '"'} });
assert.equal(fallback.status, 200);
assert.equal(fallback.headers.get('Cache-Control'), 'no-store');
const page = await fallback.text();
const prefix = page.match(/src="(\/_bundle\/[0-9a-f]{64}\/)game\.js"/)?.[1];
assert.ok(prefix);
assert.match(page, /href="#book"/);
assert.match(page, /href="\/signin-with-chatgpt/);
for (const [, file] of page.matchAll(/\b(?:src|href)="([^"#]+)"/g)) {
  if (file.startsWith('/signin-') || file.startsWith('/signout-')) continue;
  assert.ok(file.startsWith(prefix), file);
  const res = await fetch(base+file);
  assert.equal(res.status, 200, file);
  assert.equal(digest(Buffer.from(await res.arrayBuffer())), first.files[file.slice(prefix.length)], file);
}
for (const file of ['wedding-gif.js','art/portraits/eden.png','fonts/lora/files/lora-latin-wght-normal.woff2']) {
  const res = await fetch(base + prefix + file);
  assert.equal(digest(Buffer.from(await res.arrayBuffer())), first.files[file], file);
}
assert.equal(reads, 1, 'Bundled assets must bypass storage');
assert.equal((await fetch(base + '/_bundle/' + bad + '/game.js')).status,404);
assert.equal(await (await fetch(base+'/game.js')).text(),change);
bucket.get = () => { throw Error('Still offline'); };
assert.equal((await fetch(base + '/game.js')).status,503);
assert.equal((await fetch(base + '/_game/' + next + '/game.js')).status,503);
assert.equal((await fetch(base + prefix + 'game.js', {method:'HEAD'})).status,200);
bucket.get = normalGet;
assert.ok((await (await fetch(base)).text()).includes('/_game/' + next + '/game.js'));
console.log('PASS isolated fallback and recovery, including portraits, fonts and lazy module.');

// Force a real conditional write failure inside the mock bucket, exercising
// the same client retry loop and Worker as an actual push.
const normalPut = bucket.put;
const active = async () => (await (await fetch(route)).json()).run;
async function race(run, other) {
  let writes = 0;
  bucket.put = async (key, value, options) => {
    if (key === 'game/live' && JSON.parse(value).run === run && ++writes === 1) {
      const intervening = await post({files:first.files}, other, other.toString(16).padStart(40,'0'));
      assert.equal(intervening.status,200);
    }
    return normalPut(key, value, options);
  };
  try { await simulate(run); } finally { bucket.put = normalPut; }
  assert.equal(await active(), Math.max(run,other));
  assert.equal(writes, run > other ? 2 : 1);
}
await race(5,4);
await race(6,7);
const normalFetch = globalThis.fetch;
for (const [run,status] of [[8,401],[9,409],[10,422]]) {
  let attempts = 0;
  globalThis.fetch = async (url, options) => {
    if (url === route && options?.method === 'POST') {
      attempts++;
      return Response.json({error:'unexpected rejection'}, {status});
    }
    return normalFetch(url,options);
  };
  try { await assert.rejects(simulate(run), e => e.status === status); }
  finally { globalThis.fetch = normalFetch; }
  assert.equal(attempts,1);
}
assert.equal(await active(),7);
console.log('PASS competing promotions in both orders, stale run protection and permanent errors.');
