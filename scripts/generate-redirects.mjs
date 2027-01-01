import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
mkdirSync(distDir, { recursive: true });

const bundled = await esbuild.build({
  stdin: {
    contents: `
      export { PRAYERS } from './src/data/prayers/index.ts';
      export { SITE_CONFIG } from './src/data/site.ts';
      export { SITE_LOCALES, localizedPath } from './src/data/locales.ts';
      export { SITE_SLUG_REDIRECTS, CLIENT_LEGACY_REDIRECTS } from './src/data/redirects.ts';
    `,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  packages: 'external',
});

const b64 = Buffer.from(bundled.outputFiles[0].text).toString('base64');
const mod = await import(`data:text/javascript;base64,${b64}`);

function withTrailingSlash(route) {
  if (!route || route === '/') return '/';
  if (/\.[a-z0-9]+$/i.test(route)) return route;
  return route.endsWith('/') ? route : `${route}/`;
}

const canonicalSlugs = new Set(mod.PRAYERS.map((p) => p.slug));
const legacySubpath =
  mod.SITE_CONFIG.domainKey === 'mantrapdf'
    ? 'pdf-generator'
    : mod.SITE_CONFIG.domainKey === 'aartipdf'
      ? 'pdf-booklet-maker'
      : 'pdf-print-studio';
const lines = [
  `# Cloudflare Pages HTTP 301 redirects for ${mod.SITE_CONFIG.canonicalOrigin}`,
  '/en / 301',
  '/en/ / 301',
  '/en/* /:splat 301',
  '/deity / 301',
  '/deity/* / 301',
  '/festival / 301',
  '/festival/* / 301',
  '/hi/deity /hi/ 301',
  '/hi/deity/* /hi/ 301',
  '/hi/festival /hi/ 301',
  '/hi/festival/* /hi/ 301',
  '/mr/deity /mr/ 301',
  '/mr/deity/* /mr/ 301',
  '/mr/festival /mr/ 301',
  '/mr/festival/* /mr/ 301',
  '/hi/about /about/ 301',
  '/hi/about/ /about/ 301',
  '/mr/about /about/ 301',
  '/mr/about/ /about/ 301',
  '/hinglish/about /about/ 301',
  '/hinglish/about/ /about/ 301',
  '/hi/privacy /privacy/ 301',
  '/hi/privacy/ /privacy/ 301',
  '/mr/privacy /privacy/ 301',
  '/mr/privacy/ /privacy/ 301',
  '/hinglish/privacy /privacy/ 301',
  '/hinglish/privacy/ /privacy/ 301',
  '/hi/booklet-builder /booklet-builder/ 301',
  '/hi/booklet-builder/ /booklet-builder/ 301',
  '/mr/booklet-builder /booklet-builder/ 301',
  '/mr/booklet-builder/ /booklet-builder/ 301',
  '/hinglish/booklet-builder /booklet-builder/ 301',
  '/hinglish/booklet-builder/ /booklet-builder/ 301',
  '/guides / 301',
  '/guides/ / 301',
  '/hi/guides /hi/ 301',
  '/hi/guides/ /hi/ 301',
  '/mr/guides /mr/ 301',
  '/mr/guides/ /mr/ 301',
  '/hinglish/guides / 301',
  '/hinglish/guides/ / 301',
  '/hinglish/guides/* /guides/:splat 301',
  `/${legacySubpath} / 301`,
  `/${legacySubpath}/ / 301`,
  `/${legacySubpath}/* /:splat 301`,
  '/sitemaps/prayers-hinglish-1.xml /sitemap.xml 301',
  '/sitemaps/taxonomies-1.xml /sitemap.xml 301',
];

const seen = new Set(lines.filter((l) => !l.startsWith('#')).map((l) => l.split(' ')[0]));

function addRule(fromPath, toPath) {
  const cleanFrom = fromPath.startsWith('/') ? fromPath : `/${fromPath}`;
  const cleanTo = withTrailingSlash(toPath.startsWith('/') ? toPath : `/${toPath}`);
  const noSlash = cleanFrom === '/' ? '/' : cleanFrom.replace(/\/+$/, '');
  const withSlash = cleanFrom === '/' ? '/' : `${noSlash}/`;
  for (const src of [withSlash, noSlash]) {
    if (!src || seen.has(src) || src === cleanTo) continue;
    const relHtml = src === '/' ? 'index.html' : path.join(src.replace(/^\/|\/$/g, ''), 'index.html');
    if (existsSync(path.join(distDir, relHtml))) continue;
    seen.add(src);
    lines.push(`${src} ${cleanTo} 301`);
  }
}

// Specific /hinglish/<prayer> rules + catch-all placed well inside Cloudflare's ~100-rule runtime window
for (const prayer of mod.PRAYERS) {
  addRule(`/hinglish/${prayer.slug}`, `/${prayer.slug}`);
}
for (const catchAll of ['/hinglish / 301', '/hinglish/ / 301', '/hinglish/* / 301']) {
  const src = catchAll.split(' ')[0];
  if (!seen.has(src)) {
    seen.add(src);
    lines.push(catchAll);
  }
}

// Deleted zero-traffic prayers & guides → 301 to / (trailing-slash primary, stays within top 100 rules)
function addSingleRule(fromPath, toPath) {
  const cleanFrom = withTrailingSlash(fromPath.startsWith('/') ? fromPath : `/${fromPath}`);
  const cleanTo = withTrailingSlash(toPath.startsWith('/') ? toPath : `/${toPath}`);
  if (seen.has(cleanFrom) || cleanFrom === cleanTo) return;
  const relHtml = cleanFrom === '/' ? 'index.html' : path.join(cleanFrom.replace(/^\/|\/$/g, ''), 'index.html');
  if (existsSync(path.join(distDir, relHtml))) return;
  seen.add(cleanFrom);
  lines.push(`${cleanFrom} ${cleanTo} 301`);
}
const RETIRED_PRAYER_SLUGS = {
  bhajanpdf: ['shri-krishna-govind-hare-murari-pdf', 'vaishnava-jana-to-bhajan-pdf'],
  mantrapdf: ['mahalakshmi-ashtakam-pdf', 'sankat-mochan-hanuman-ashtak-pdf'],
  aartipdf: [
    'hanuman-chalisa-pdf',
    'hanuman-ji-ki-aarti-pdf',
    'laxmi-ji-ki-aarti-pdf',
    'aarti-kunj-bihari-ki-pdf',
    'om-jai-jagdish-hare-pdf',
    'jai-ambe-gauri-aarti-pdf',
  ],
};
const RETIRED_GUIDE_SLUGS = {
  bhajanpdf: ['ekadashi-bhajan-satsang-guide'],
  mantrapdf: ['how-to-do-sri-suktam-puja-at-home', 'mahamrityunjaya-mantra-meaning-benefits-myths'],
  aartipdf: [
    'diwali-ganesh-laxmi-aarti-sequence',
    'hanuman-chalisa-and-aarti-order',
    'janmashtami-krishna-aarti-bhajan-order',
  ],
};
for (const slug of RETIRED_PRAYER_SLUGS[mod.SITE_CONFIG.domainKey] || []) {
  addSingleRule(`/${slug}`, '/');
  addSingleRule(`/hi/${slug}`, '/hi/');
  addSingleRule(`/mr/${slug}`, '/mr/');
}
for (const slug of RETIRED_GUIDE_SLUGS[mod.SITE_CONFIG.domainKey] || []) {
  addSingleRule(`/guides/${slug}`, '/');
  addSingleRule(`/hi/guides/${slug}`, '/hi/');
  addSingleRule(`/mr/guides/${slug}`, '/mr/');
}

for (const r of mod.SITE_SLUG_REDIRECTS) {
  if (canonicalSlugs.has(r.fromSlug)) continue;
  addRule(`/${r.fromSlug}`, r.toPath);
}

for (const r of mod.SITE_SLUG_REDIRECTS) {
  if (canonicalSlugs.has(r.fromSlug)) continue;
  for (const locale of ['hi', 'mr']) {
    addRule(mod.localizedPath(locale, `/${r.fromSlug}`), mod.localizedPath(locale, r.toPath));
  }
}

for (const [legacyFrom, legacyTo] of Object.entries(mod.CLIENT_LEGACY_REDIRECTS)) {
  for (const locale of mod.SITE_LOCALES) {
    addRule(mod.localizedPath(locale, legacyFrom), mod.localizedPath(locale, legacyTo));
  }
}

lines.push('');
const outFile = path.join(distDir, '_redirects');
writeFileSync(outFile, lines.join('\n'), 'utf8');
console.log(`[generate-redirects] Wrote ${lines.filter((l) => l && !l.startsWith('#')).length} rules → dist/_redirects`);
