import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(join(root, path), 'utf8');

test('mobile page declares safe-area viewport and install manifest', () => {
  const html = read('index.html');
  assert.match(html, /viewport-fit=cover/);
  assert.match(html, /rel=["']manifest["']/);
});

test('web app manifest supports home-screen installation', () => {
  assert.ok(existsSync(join(root, 'manifest.webmanifest')), 'manifest.webmanifest should exist');
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.ok(manifest.icons.some((icon) => icon.sizes === '192x192'));
  assert.ok(manifest.icons.some((icon) => icon.sizes === '512x512'));
  for (const icon of manifest.icons) assert.ok(existsSync(join(root, icon.src)), `${icon.src} should exist`);
});

test('app registers an offline service worker', () => {
  assert.match(read('src/main.js'), /serviceWorker\.register/);
  const worker = read('service-worker.js');
  assert.match(worker, /addEventListener\(['"]install['"]/);
  assert.match(worker, /addEventListener\(['"]fetch['"]/);
});
