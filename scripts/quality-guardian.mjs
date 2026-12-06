import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const basePrefix = (process.env.ASTRO_BASE || '').replace(/\/$/, '');
const failures = [];
const seenTitles = new Map();
const seenDescs = new Map();

function walk(dir) {
  const found = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}

const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
for (const file of htmlFiles) {
  const rel = path.relative(dist, file);
  const html = readFileSync(file, 'utf8');
  if (rel === '404.html') continue;

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);
  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;

  if (!titleMatch) failures.push(`${rel}: missing <title>`);
  else {
    const t = titleMatch[1].trim();
    if (seenTitles.has(t)) failures.push(`${rel}: duplicate title "${t}" (also in ${seenTitles.get(t)})`);
    else seenTitles.set(t, rel);
  }

  if (!descMatch) failures.push(`${rel}: missing meta description`);
  else {
    const d = descMatch[1].trim();
    if (seenDescs.has(d)) failures.push(`${rel}: duplicate description (also in ${seenDescs.get(d)})`);
    else seenDescs.set(d, rel);
  }

  if (!canonicalMatch) failures.push(`${rel}: missing canonical link`);
  if (h1Count !== 1) failures.push(`${rel}: expected exactly 1 <h1>, found ${h1Count}`);

  for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)) {
    let p = new URL(m[2]).pathname;
    if (basePrefix && p.startsWith(basePrefix)) p = p.slice(basePrefix.length);
    const clean = p.replace(/^\/|\/$/g, '');
    const targetFile = clean ? path.join(dist, clean, 'index.html') : path.join(dist, 'index.html');
    if (!existsSync(targetFile)) {
      failures.push(`${rel}: broken hreflang=${m[1]} target ${m[2]}`);
    }
  }
}

if (failures.length) {
  for (const f of failures) console.error('SEO Failure:', f);
  process.exit(1);
}
console.log(`✓ Quality Guardian verified ${htmlFiles.length} HTML routes.`);
