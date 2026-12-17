// Tiny static file server for this folder (supports video range requests). Local only.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname);
const TYPES = { '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.avif': 'image/avif', '.svg': 'image/svg+xml', '.js': 'text/javascript', '.css': 'text/css', '.mp4': 'video/mp4' };
const srv = http.createServer((req, res) => {
  let u = decodeURIComponent(req.url.split('?')[0]);
  if (u.endsWith('/')) u += 'index.html';
  const p = path.join(ROOT, u);
  if (!p.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.stat(p, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404); return res.end('not found'); }
    const type = TYPES[path.extname(p).toLowerCase()] || 'application/octet-stream';
    const range = req.headers.range;
    if (range) {
      const [s, e] = range.replace('bytes=', '').split('-');
      const start = parseInt(s, 10), end = e ? parseInt(e, 10) : st.size - 1;
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
      return fs.createReadStream(p, { start, end }).pipe(res);
    }
    res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'Accept-Ranges': 'bytes' });
    fs.createReadStream(p).pipe(res);
  });
});
// --lan: also reachable from phones on the same Wi-Fi (port 4322)
const LAN = process.argv.includes('--lan'), PORT = LAN ? 4322 : 4321;
srv.listen(PORT, LAN ? '0.0.0.0' : '127.0.0.1', () => console.log('website draft on port ' + PORT + (LAN ? ' (Wi-Fi)' : '')));
