import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import basemap from './basemap.mjs';

const dir = fileURLToPath(new URL('./vercel-dist/', import.meta.url));
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.txt':'text/plain'};
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/workspace/') return res.writeHead(307, { Location: '/workspace' + url.search }).end();
    if (url.pathname === '/api/basemap') return await basemap(req, res);
    if (req.method !== 'GET' && req.method !== 'HEAD') return res.writeHead(405).end();
    const name = decodeURIComponent((url.pathname === '/' || url.pathname === '/workspace') ? '/index.html' : url.pathname);
    const file = path.resolve(dir, '.' + name);
    if (!file.startsWith(dir) || !(await stat(file)).isFile()) return res.writeHead(404).end();
    res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
    res.end(req.method === 'HEAD' ? undefined : await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(Number(process.env.PORT || 4175), process.env.HOST || '127.0.0.1');
