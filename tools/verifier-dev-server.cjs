'use strict';
// Local integration server for browser-checking the static verifier + real API handler.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const verify = require('../api/verify.js');
const root = path.resolve(__dirname, '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };
const port = Number(process.argv[2] || 8000);

http.createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (pathname === '/api/verify') {
    let raw = '';
    req.setEncoding('utf8');
    for await (const chunk of req) {
      raw += chunk;
      if (Buffer.byteLength(raw) > 3_100_000) { res.writeHead(413).end('Payload too large'); return; }
    }
    try { req.body = JSON.parse(raw || '{}'); }
    catch { req.body = raw; }
    const response = {
      statusCode: 200,
      setHeader(name, value) { res.setHeader(name, value); },
      status(code) { this.statusCode = code; return this; },
      json(value) { res.statusCode = this.statusCode; res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(value)); },
      end() { res.statusCode = this.statusCode; res.end(); },
    };
    verify(req, response);
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end('Method not allowed'); return; }
  let file;
  try { file = path.resolve(root, `.${decodeURIComponent(pathname)}`); }
  catch { res.writeHead(400).end('Bad path'); return; }
  if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403).end('Forbidden'); return; }
  try {
    const stat = fs.statSync(file);
    if (!stat.isFile()) throw new Error('Not a file');
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    if (req.method === 'HEAD') res.end(); else fs.createReadStream(file).pipe(res);
  } catch { res.writeHead(404).end('Not found'); }
}).listen(port, '0.0.0.0', () => console.log(`Verifier test server listening on 0.0.0.0:${port}`));
