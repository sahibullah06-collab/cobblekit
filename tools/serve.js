// Local server that behaves like Cloudflare Pages: clean URLs, 404.html, headers from _headers.
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || 'dist'), port = +(process.argv[3] || 8787);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain', '.wasm': 'application/wasm', '.webmanifest': 'application/manifest+json' };
const hdr = {}; try { let cur = null; for (const l of fs.readFileSync(path.join(root, '_headers'), 'utf8').split('\n')) { if (!l.trim()) continue; if (!/^\s/.test(l)) { cur = l.trim(); hdr[cur] = hdr[cur] || {}; } else { const i = l.indexOf(':'); hdr[cur][l.slice(0, i).trim()] = l.slice(i + 1).trim(); } } } catch (e) {}
const redirects = []; try { for (const l of fs.readFileSync(path.join(root, '_redirects'), 'utf8').split('\n')) { const p = l.trim().split(/\s+/); if (p.length >= 2 && !l.startsWith('#')) redirects.push(p); } } catch (e) {}
const match = (pat, u) => new RegExp('^' + pat.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$').test(u);
http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]);
  for (const [a, b, c] of redirects) if (a === u) { res.writeHead(+(c || 301), { Location: b }); return res.end(); }
  let f = path.join(root, u), status = 200;
  if (u.endsWith('/')) f = path.join(f, 'index.html');
  else if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = f + '.html';
  if (!f.startsWith(root) || !fs.existsSync(f)) { f = path.join(root, '404.html'); status = 404; }
  const h = { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' };
  for (const [pat, v] of Object.entries(hdr)) if (match(pat, u)) Object.assign(h, v);
  delete h['Strict-Transport-Security']; h['Content-Security-Policy'] = (h['Content-Security-Policy'] || '').replace('upgrade-insecure-requests', '');
  res.writeHead(status, h); fs.createReadStream(f).pipe(res);
}).listen(port, () => console.log('serving', root, 'on', port));
