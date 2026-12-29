// Shows the site on this computer: node serve.js, then open the address it prints.
const http = require('http');
const fs = require('fs');
const path = require('path');
const port = Number(process.argv[2]) || 8940;
const { base } = require('./src/site');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
http.createServer((req, res) => {
  let url;
  try { url = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400); return res.end(); }
  if (base !== '/' && url.startsWith(base)) url = url.slice(base.length - 1); // the 404 page uses full addresses
  // Like GitHub Pages: /blog/ is blog/index.html and /services/apps is services/apps.html
  const file = path.join(__dirname, url.endsWith('/') ? url + 'index.html' : path.extname(url) ? url : url + '.html');
  // Only page files inside the project, nothing hidden such as .git
  const allowed = file.startsWith(__dirname + path.sep) && !/[\\/]\./.test(file.slice(__dirname.length)) && types[path.extname(file)];
  const found = allowed && fs.existsSync(file);
  const send = found ? file : path.join(__dirname, '404.html');
  res.writeHead(found ? 200 : 404, { 'content-type': types[path.extname(send)], 'cache-control': 'no-cache' });
  fs.createReadStream(send).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`));
