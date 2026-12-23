import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { types } from './types.mjs';

const web = new URL('../web/', import.meta.url);
const port = 4173;
const host = '127.0.0.1';
const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.headers.host !== host + ':' + port) return res.writeHead(403).end();
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end();
  const path = req.url.split('?')[0];
  const name = path === '/' ? 'index.html' : path.slice(1);
  const type = types[extname(name)];
  if (!type || !/^(?:[\w-]+\/)*[\w.-]+$/.test(name)) return res.writeHead(404).end();
  try {
    const contents = await readFile(new URL(name, web));
    res.writeHead(200, { 'Content-Type': type });
    res.end(req.method === 'HEAD' ? undefined : contents);
  } catch {
    res.writeHead(404).end();
  }
});
server.on('error', err => {
  console.error(err.code === 'EADDRINUSE' ? 'Cổng 4173 đang bận. Hãy dừng phiên chạy trước rồi thử lại.' : err.message);
  process.exitCode = 1;
});
server.listen(port, host, () => console.log('Game: http://' + host + ':' + port + '/'));
