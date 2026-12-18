import { createServer as createHttpServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const MAX_URL_LENGTH = 2_048;
const HTML_ROUTES = new Map([
  ['/', 'labs/index.html'],
  ['/labs/', 'labs/index.html'],
  ['/labs/index.html', 'labs/index.html'],
  ['/labs/parser.html', 'labs/parser.html'],
  ['/labs/dom.html', 'labs/dom.html'],
]);
const ASSET_ROUTES = new Map([
  ['/assets/lab.css', 'assets/lab.css'],
  ['/assets/lab.js', 'assets/lab.js'],
  ['/assets/parser.js', 'assets/parser.js'],
  ['/assets/dom.js', 'assets/dom.js'],
  ['/assets/favicon.svg', 'assets/favicon.svg'],
  ['/assets/fonts/geist-latin-wght-normal.woff2', 'assets/fonts/geist-latin-wght-normal.woff2'],
  ['/assets/fonts/jetbrains-mono-latin-wght-normal.woff2', 'assets/fonts/jetbrains-mono-latin-wght-normal.woff2'],
]);
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.woff2': 'font/woff2',
};
const STRICT_CSP = "default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'";
const EXPERIMENT_CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'";

function sendText(response, status, message, method = 'GET') {
  const body = `${message}\n`;
  response.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(method === 'HEAD' ? undefined : body);
}

function resolveRoute(pathname) {
  return HTML_ROUTES.get(pathname) ?? ASSET_ROUTES.get(pathname);
}

export function createServer() {
  return createHttpServer(async (request, response) => {
    const method = request.method ?? 'GET';
    if (method !== 'GET' && method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD');
      sendText(response, 405, 'Method not allowed', method);
      return;
    }

    if (!request.url || request.url.length > MAX_URL_LENGTH) {
      sendText(response, 414, 'URL too long', method);
      return;
    }

    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    } catch {
      sendText(response, 400, 'Malformed URL', method);
      return;
    }

    const relativePath = resolveRoute(pathname);
    if (!relativePath || pathname.includes('\0')) {
      sendText(response, 404, 'Not found', method);
      return;
    }

    const filePath = path.resolve(ROOT, relativePath);
    if (!filePath.startsWith(`${ROOT}${path.sep}`)) {
      sendText(response, 404, 'Not found', method);
      return;
    }

    try {
      const body = await readFile(filePath);
      const extension = path.extname(filePath);
      const isExperiment = pathname === '/labs/parser.html' || pathname === '/labs/dom.html';
      response.writeHead(200, {
        'Content-Type': MIME_TYPES[extension] ?? 'application/octet-stream',
        'Content-Length': body.length,
        'Content-Security-Policy': isExperiment ? EXPERIMENT_CSP : STRICT_CSP,
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Resource-Policy': 'same-origin',
        'Cache-Control': 'no-store',
      });
      response.end(method === 'HEAD' ? undefined : body);
    } catch (error) {
      if (error?.code !== 'ENOENT') {
        console.error(`Unable to read ${relativePath}: ${error.message}`);
      }
      sendText(response, 404, 'Not found', method);
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number.parseInt(process.env.PORT ?? '4173', 10);
  const host = process.env.HOST ?? '127.0.0.1';
  const server = createServer();
  server.listen(port, host, () => {
    console.log(`XSS Researcher Academy lab: http://${host}:${port}`);
    console.log('Local training only. Do not expose this server to a network.');
  });
}
