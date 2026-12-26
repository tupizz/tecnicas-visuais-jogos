// Serves the renderer and saves each drawn tile to public/img. Local use only.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const pages = { '/': ['render/index.html', 'text/html'], '/src/shaders.js': ['src/shaders.js', 'text/javascript'] };

for (const file of ['src/ilustracoes.js','src/oficina.js','render/pranchas.js']) {
  pages['/'+file] = [file, 'text/javascript'];
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost').pathname;
  if (req.method === 'POST') {
    const parts = [];
    req.on('data', d => parts.push(d)).on('end', () => {
      const body = Buffer.concat(parts);
      const name = url.match(/^\/save\/([a-z]+(?:-sem|-com)?)$/)?.[1];
      if (name) fs.writeFileSync(path.join(root, 'public/img', `${name}.jpg`), body);
      if (url === '/done') console.log(String(body));
      res.end();
    });
    return;
  }
  const page = pages[url];
  if (!page) { res.statusCode = 404; res.end(); return; }
  res.setHeader('content-type', page[1]);
  res.end(fs.readFileSync(path.join(root, page[0])));
}).listen(8791, '127.0.0.1', () => console.log('http://localhost:8791'));
