// Serve only the public files emitted by "npm run build:web".
const http = require('node:http');
const path = require('node:path');
const fs = require('node:fs');
const root = path.join(__dirname, 'dist');
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.webp': 'image/webp',
};
if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('Extract the complete preview archive or run npm run build:web first.');
  process.exit(1);
}
const files = new Map();
for (const entry of fs.readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = path.join(entry.parentPath, entry.name);
  const key = '/' + path.relative(root, file).split(path.sep).join('/');
  files.set(key, file);
}
const server = http.createServer((req, res) => {
  let url;
  try {
    url = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    res.writeHead(400).end();
    return;
  }
  const file = files.get(url) || (!path.extname(url) && files.get('/index.html'));
  if (!file) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream');
  res.setHeader('Cache-Control', 'no-cache');
  fs.createReadStream(file)
    .on('error', () => res.destroy())
    .pipe(res);
});
server.on('error', (err) => {
  console.error(err.message);
  process.exitCode = 1;
});
server.listen(4173, '127.0.0.1', () => {
  console.log('Silk Road Kitchen is ready. Open http://127.0.0.1:4173');
  console.log('Keep this window open. Press Ctrl+C to stop.');
  if (process.argv.includes('--open') && process.platform === 'win32') {
    require('node:child_process').execFile('explorer.exe', ['http://127.0.0.1:4173']);
  }
});
