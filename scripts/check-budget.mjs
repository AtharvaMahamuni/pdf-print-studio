import { gzipSync } from 'node:zlib';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const base = (process.env.ASTRO_BASE || '/').replace(/\/$/, '');
const failures = [];

function walk(dir) {
  const found = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}

function linkedAssets(html, ext) {
  const pattern =
    ext === 'js'
      ? /<script\b[^>]*\bsrc="([^"]+\.js)"/g
      : /<link\b[^>]*\bhref="([^"]+\.css)"/g;
  return [...html.matchAll(pattern)].map((m) => m[1]);
}

function readDistUrl(url) {
  let rel = url;
  if (base && rel.startsWith(base)) rel = rel.slice(base.length);
  if (rel.startsWith('/')) rel = rel.slice(1);
  return readFileSync(path.join(dist, rel));
}

const files = walk(dist);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const homeHtml = readFileSync(path.join(dist, 'index.html'), 'utf8');

const homeGzip = gzipSync(Buffer.from(homeHtml)).length;
console.log(`home HTML gzip: ${homeGzip} bytes`);
if (homeGzip > 55 * 1024) failures.push(`Home HTML ${homeGzip}B exceeds 55 KB gzip limit.`);

const homeJs = [...new Set(linkedAssets(homeHtml, 'js'))];
let homeJsGzip = 0;
for (const url of homeJs) homeJsGzip += gzipSync(readDistUrl(url)).length;
console.log(`home JS gzip: ${homeJsGzip} bytes across ${homeJs.length} file(s)`);
if (homeJsGzip > 30 * 1024) failures.push(`Home JS ${homeJsGzip}B exceeds 30 KB gzip limit.`);

const forbidden = ['facebook.net', 'hotjar.com', 'tiktok.com', 'doubleclick.net', 'googletagmanager.com'];
const allowedTagPrefix = 'https://www.googletagmanager.com/gtm.js?id=GTM-M268DTZK';
for (const file of htmlFiles) {
  const sanitized = readFileSync(file, 'utf8').replaceAll(allowedTagPrefix, '');
  for (const token of forbidden) {
    if (sanitized.includes(token)) {
      failures.push(`${path.relative(dist, file)} contains forbidden tracker: ${token}`);
    }
  }
}

if (failures.length) {
  for (const f of failures) console.error('Budget Failure:', f);
  process.exit(1);
}
console.log('✓ All asset and privacy budgets passed.');
