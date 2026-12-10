import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {resolve, extname, sep} from 'node:path';

const mime = {
  '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8', '.woff2':'font/woff2', '.svg':'image/svg+xml',
  '.txt':'text/plain; charset=utf-8', '.xml':'application/xml; charset=utf-8',
  '.webp':'image/webp', '.png':'image/png', '.jpg':'image/jpeg', '.ico':'image/x-icon',
};

export function startServer(port = 0, {reviewLocal = false} = {}) {
  const root = resolve(reviewLocal ? '.local-review/site' : 'site');
  return new Promise(resolveServer => {
    const server = createServer(async (req, res) => {
      const headers = {'Cache-Control':'no-store'};
      try {
        const url = new URL(req.url, 'http://localhost');
        const path = decodeURIComponent(url.pathname);
        if (!path.startsWith('/')) throw Error('Invalid path');
        let file = resolve(root, '.' + path);
        if (file !== root && !file.startsWith(root + sep)) {
          res.writeHead(403);
          res.end();
          return;
        }
        const info = await stat(file);
        if (info.isDirectory() && !url.pathname.endsWith('/')) {
          res.writeHead(308, {Location:url.pathname + '/' + url.search, ...headers});
          res.end();
          return;
        }
        if (info.isDirectory()) file = resolve(file, 'index.html');
        const data = await readFile(file);
        res.writeHead(200, {'Content-Type':mime[extname(file)] || 'application/octet-stream', ...headers});
        res.end(req.method === 'HEAD' ? undefined : data);
      } catch {
        const fallback = await readFile(resolve(root, '404.html')).catch(() => null);
        res.writeHead(404, {'Content-Type':fallback ? mime['.html'] : mime['.txt'], ...headers});
        res.end(req.method === 'HEAD' ? undefined : fallback || 'Página não encontrada');
      }
    });
    server.listen(port, '127.0.0.1', () => resolveServer({
      server, url:`http://127.0.0.1:${server.address().port}/`,
    }));
  });
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const {url} = await startServer(Number(process.env.PORT) || 4173, {
    reviewLocal:process.argv.includes('--review-local'),
  });
  console.log(url);
}
