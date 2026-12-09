// serve.ts — serve the entry locally for playtesting.
//   node --experimental-strip-types serve.ts   (Node 22+)
// then open http://localhost:8123/game/index.html
import { createServer } from 'node:http';
import { readFileSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const PORT = 8123;
const MIME: Record<string, string> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
};

createServer((req, res) => {
  const url = decodeURIComponent(req.url?.split('?')[0] ?? '/');
  const path = join(here, url === '/' ? 'game/index.html' : url);
  if (!existsSync(path) || !path.startsWith(here)) {
    res.writeHead(404);
    res.end('not found');
    return;
  }
  res.writeHead(200, { 'content-type': MIME[extname(path)] ?? 'application/octet-stream' });
  res.end(readFileSync(path));
}).listen(PORT, () => console.log(`STEAMWORKS at http://localhost:${PORT}/game/index.html`));
