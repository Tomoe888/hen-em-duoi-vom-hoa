import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = new URL('../', import.meta.url);
const web = new URL('web/', root);
const assets = Object.create(null);
import { types } from './types.mjs';

for (const name of (await readdir(web, { recursive: true })).sort()) {
  const type = types[extname(name)];
  if (!type) continue;
  const path = name.replaceAll('\\', '/');
  const data = await readFile(new URL(path, web));
  const etag = '"' + createHash('sha256').update(data).digest('hex') + '"';
  assets['/' + path] = { type, etag, encoded: data.toString('base64') };
}

const worker = await readFile(new URL('worker/index.js', root), 'utf8');
const release = await readFile(new URL('worker/release.js', root), 'utf8');
const bundleId = createHash('sha256').update(JSON.stringify(
  Object.entries(assets).map(([path, asset]) => [path, asset.etag])
)).digest('hex');
const output = 'const assets = ' + JSON.stringify(assets) + ';\nconst assetTypes = ' +
  JSON.stringify(types) + ';\nconst bundleId = ' + JSON.stringify(bundleId) + ';\n' + release + '\n' + worker;
await mkdir(new URL('dist/server/', root), { recursive: true });
await writeFile(new URL('dist/server/index.js', root), output);
console.log('Built ' + Object.keys(assets).length + ' assets (' + gzipSync(output).length + ' bytes compressed).');
