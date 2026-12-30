import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');
const basePrefix = (process.env.ASTRO_BASE || '').replace(/\/$/, '');
const failures = [];
const seenTitles = new Map();
const seenDescs = new Map();
const indexablePaths = new Set();
const intentionalNoIndexPaths = new Set();
const MIN_INDEXABLE_MAIN_WORDS = 200;

function countMainWords(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const chunk = (mainMatch ? mainMatch[1] : html)
    .replace(/<(script|style|svg)[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ');
  return chunk.trim().split(/\s+/).filter(Boolean).length;
}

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
const internalLinks = [];
for (const file of htmlFiles) {
  const rel = path.relative(dist, file);
  const html = readFileSync(file, 'utf8');
  if (rel === '404.html') continue;
  const isNoIndex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
  const cleanRoute =
    rel === 'index.html'
      ? '/'
      : `/${rel.replace(/\/index\.html$/, '').replace(/\.html$/, '')}/`;
  if (!isNoIndex) {
    indexablePaths.add(cleanRoute);
    const wordCount = countMainWords(html);
    if (wordCount < MIN_INDEXABLE_MAIN_WORDS) {
      failures.push(`${rel}: indexable page has only ${wordCount} <main> words (minimum ${MIN_INDEXABLE_MAIN_WORDS})`);
    }
  } else if (/<meta\s+name="robots"\s+content="noindex,\s*follow"/i.test(html)) {
    intentionalNoIndexPaths.add(cleanRoute);
  }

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
  else {
    const canPath = new URL(canonicalMatch[1]).pathname;
    if (!canPath.endsWith('/')) {
      failures.push(`${rel}: canonical URL must end with trailing slash (${canonicalMatch[1]})`);
    }
  }
  if (h1Count !== 1) failures.push(`${rel}: expected exactly 1 <h1>, found ${h1Count}`);

  for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)) {
    let p = new URL(m[2]).pathname;
    if (!p.endsWith('/')) {
      failures.push(`${rel}: hreflang=${m[1]} URL must end with trailing slash (${m[2]})`);
    }
    if (basePrefix && p.startsWith(basePrefix)) p = p.slice(basePrefix.length);
    const clean = p.replace(/^\/|\/$/g, '');
    const targetFile = clean ? path.join(dist, clean, 'index.html') : path.join(dist, 'index.html');
    if (!existsSync(targetFile)) {
      failures.push(`${rel}: broken hreflang=${m[1]} target ${m[2]}`);
    }
  }

  if (!isNoIndex) {
    const bodyHtml = html.replace(/<script[\s\S]*?<\/script>/gi, '');
    for (const a of bodyHtml.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const href = a[1];
      if (!href.startsWith('/') || href.startsWith('//')) continue;
      const pathname = href.split('#')[0].split('?')[0];
      if (pathname === '/' || /\.[a-z0-9]+$/i.test(pathname)) continue;
      if (!pathname.endsWith('/')) {
        failures.push(`${rel}: internal link missing trailing slash (${href})`);
        continue;
      }
      const noBase = basePrefix && pathname.startsWith(basePrefix) ? pathname.slice(basePrefix.length) || '/' : pathname;
      internalLinks.push({ rel, href, noBase });
    }
  }
}

for (const link of internalLinks) {
  if (!indexablePaths.has(link.noBase)) {
    if (intentionalNoIndexPaths.has(link.noBase)) {
      continue;
    }
    failures.push(`${link.rel}: internal link points to non-indexable or missing route (${link.href})`);
  }
}
if (!existsSync(path.join(dist, '_redirects'))) {
  failures.push('dist/_redirects: missing Cloudflare Pages HTTP 301 rules file');
}

const rootSitemapFile = path.join(dist, 'sitemap.xml');
if (!existsSync(rootSitemapFile)) {
  failures.push('sitemap.xml: missing root sitemap index');
} else {
  const indexXml = readFileSync(rootSitemapFile, 'utf8');
  if (!indexXml.includes('<sitemapindex')) {
    failures.push('sitemap.xml: expected hierarchical <sitemapindex>');
  }
  const shardLocs = [...indexXml.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (shardLocs.length === 0) failures.push('sitemap.xml: contains no child sitemaps');

  const coveredPaths = new Set();
  for (const shardUrl of shardLocs) {
    let p = new URL(shardUrl).pathname;
    if (basePrefix && p.startsWith(basePrefix)) p = p.slice(basePrefix.length);
    const shardFile = path.join(dist, p.replace(/^\/+/, ''));
    if (!existsSync(shardFile)) {
      failures.push(`sitemap.xml: missing child sitemap file ${shardUrl}`);
      continue;
    }
    const shardXml = readFileSync(shardFile, 'utf8');
    if (!shardXml.includes('<urlset')) {
      failures.push(`${p}: expected <urlset>`);
      continue;
    }
    const urlLocs = [...shardXml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    if (urlLocs.length === 0) failures.push(`${p}: empty child sitemap`);
    if (urlLocs.length > 50000) failures.push(`${p}: exceeds 50,000 URL limit (${urlLocs.length})`);
    for (const loc of urlLocs) {
      let up = new URL(loc).pathname;
      if (basePrefix && up.startsWith(basePrefix)) up = up.slice(basePrefix.length);
      const norm = up === '' ? '/' : up;
      if (!indexablePaths.has(norm)) {
        failures.push(`${p}: includes non-indexable or missing route ${loc}`);
      } else {
        coveredPaths.add(norm);
      }
    }
    for (const alt of shardXml.matchAll(/<xhtml:link[^>]+href="([^"]+)"/g)) {
      let ap = new URL(alt[1]).pathname;
      if (basePrefix && ap.startsWith(basePrefix)) ap = ap.slice(basePrefix.length);
      const norm = ap === '' ? '/' : ap;
      if (!indexablePaths.has(norm)) {
        failures.push(`${p}: broken xhtml:link alternate ${alt[1]}`);
      }
    }
  }
  for (const expectedRoute of indexablePaths) {
    if (!coveredPaths.has(expectedRoute)) {
      failures.push(`sitemap hierarchy: missing indexable route ${expectedRoute}`);
    }
  }
}

// Site-isolation check: forbid references to sibling domains in published HTML/XML/TXT/JSON
const ALL_DOMAINS = ['bhajanpdf.in', 'mantrapdf.in', 'aartipdf.in'];
const siteConfigSrc = readFileSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/data/site.ts'), 'utf8');
const ownDomainMatch = siteConfigSrc.match(/canonicalOrigin:\s*'https?:\/\/([^/']+)/);
const ownDomain = ownDomainMatch ? ownDomainMatch[1] : '';
const otherDomains = ALL_DOMAINS.filter((d) => d !== ownDomain);
const isolatedFiles = walk(dist).filter((f) => /\.(html|xml|txt|json)$/i.test(f));
for (const file of isolatedFiles) {
  const rel = path.relative(dist, file);
  const content = readFileSync(file, 'utf8');
  for (const domain of otherDomains) {
    if (content.includes(domain)) {
      failures.push(`${rel}: cross-site reference to forbidden domain "${domain}"`);
    }
  }
}

if (failures.length) {
  for (const f of failures) console.error('SEO Failure:', f);
  process.exit(1);
}
console.log(`✓ Quality Guardian verified ${htmlFiles.length} HTML routes and hierarchical sitemaps (${indexablePaths.size} indexable URLs).`);
