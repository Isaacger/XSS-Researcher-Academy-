import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from '../server.mjs';

let server;
let baseUrl;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
});

test('overview is served with a restrictive CSP', async () => {
  const response = await fetch(`${baseUrl}/`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/html/);
  assert.match(response.headers.get('content-security-policy'), /script-src 'self';/);
  assert.match(response.headers.get('content-security-policy'), /connect-src 'none'/);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  assert.match(await response.text(), /XSS Researcher/);
});

test('experiment pages permit inline handlers but block connections', async () => {
  for (const path of ['/labs/parser.html', '/labs/dom.html']) {
    const response = await fetch(`${baseUrl}${path}`);
    const csp = response.headers.get('content-security-policy');
    assert.equal(response.status, 200);
    assert.match(csp, /script-src 'self' 'unsafe-inline'/);
    assert.match(csp, /connect-src 'none'/);
    assert.match(csp, /object-src 'none'/);
  }
});

test('only explicit routes are available', async () => {
  for (const path of ['/server.mjs', '/README.md', '/tests/server.test.mjs', '/labs/unknown.html', '/%2e%2e%2fserver.mjs']) {
    const response = await fetch(`${baseUrl}${path}`);
    assert.equal(response.status, 404, path);
  }
});

test('state-changing methods are rejected', async () => {
  const response = await fetch(`${baseUrl}/`, { method: 'POST' });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET, HEAD');
});

test('HEAD returns headers without a body', async () => {
  const response = await fetch(`${baseUrl}/labs/parser.html`, { method: 'HEAD' });
  assert.equal(response.status, 200);
  assert.ok(Number(response.headers.get('content-length')) > 1_000);
  assert.equal(await response.text(), '');
});

test('local font assets are available with the correct MIME type', async () => {
  const response = await fetch(`${baseUrl}/assets/fonts/geist-latin-wght-normal.woff2`);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'font/woff2');
  assert.ok((await response.arrayBuffer()).byteLength > 10_000);
});
