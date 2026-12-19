import { PRAYERS } from '../data/prayers';
import { DEITIES } from '../data/deities';
import { FESTIVALS } from '../data/festivals';
import { GUIDES } from '../data/guides';
import { SITE_CONFIG } from '../data/site';
import { LOCALE_HREFLANG, INDEXABLE_LOCALES, localizedPath } from '../data/locales';
import { resolveSitePrefix } from './url';
import type { SiteLocale } from '../types/devotional';

export const DEFAULT_SITEMAP_CHUNK_SIZE = 10000;
export const DEFAULT_CONTENT_LASTMOD = '2026-12-06';

export interface SitemapAlternate {
  hreflang: string;
  href: string;
}

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  baseRoutePath: string;
  alternates: SitemapAlternate[];
}

export interface SitemapShard {
  shardId: string;
  section: 'core' | 'prayers' | 'guides' | 'taxonomies';
  locale?: SiteLocale;
  page: number;
  loc: string;
  lastmod: string;
  entries: SitemapUrlEntry[];
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function chunkItems<T>(
  items: readonly T[],
  chunkSize = DEFAULT_SITEMAP_CHUNK_SIZE
): T[][] {
  if (chunkSize < 1) throw new Error('chunkSize must be >= 1');
  if (items.length === 0) return [];
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    chunks.push(items.slice(i, i + chunkSize));
  }
  return chunks;
}

function buildEntry(
  prefix: string,
  locale: SiteLocale,
  baseRoutePath: string,
  lastmod = DEFAULT_CONTENT_LASTMOD
): SitemapUrlEntry {
  const alternates: SitemapAlternate[] = [
    ...INDEXABLE_LOCALES.map((altLocale) => ({
      hreflang: LOCALE_HREFLANG[altLocale],
      href: `${prefix}${localizedPath(altLocale, baseRoutePath)}`,
    })),
    {
      hreflang: 'x-default',
      href: `${prefix}${localizedPath('en', baseRoutePath)}`,
    },
  ];
  return {
    loc: `${prefix}${localizedPath(locale, baseRoutePath)}`,
    lastmod,
    baseRoutePath,
    alternates,
  };
}

function latestDate(entries: readonly SitemapUrlEntry[]): string {
  if (entries.length === 0) return DEFAULT_CONTENT_LASTMOD;
  return entries.reduce(
    (max, item) => (item.lastmod > max ? item.lastmod : max),
    entries[0].lastmod
  );
}

function makeShardsFromEntries(
  prefix: string,
  section: SitemapShard['section'],
  prefixId: string,
  entries: readonly SitemapUrlEntry[],
  chunkSize: number,
  locale?: SiteLocale
): SitemapShard[] {
  return chunkItems(entries, chunkSize).map((chunk, idx) => {
    const page = idx + 1;
    const shardId = `${prefixId}-${page}`;
    return {
      shardId,
      section,
      locale,
      page,
      loc: `${prefix}/sitemaps/${shardId}.xml`,
      lastmod: latestDate(chunk),
      entries: chunk,
    };
  });
}

export function getSitemapPrefix(site?: URL): string {
  return resolveSitePrefix(site, SITE_CONFIG.canonicalOrigin);
}

export function getSitemapShards(
  prefix: string,
  chunkSize = DEFAULT_SITEMAP_CHUNK_SIZE
): SitemapShard[] {
  const shards: SitemapShard[] = [];
  const guideLatest = GUIDES.reduce(
    (max, g) => (g.updatedAt > max ? g.updatedAt : max),
    DEFAULT_CONTENT_LASTMOD
  );

  // 1. Core hub & utility routes across all locales
  const coreRoutes: Array<{ path: string; lastmod: string }> = [
    { path: '/', lastmod: guideLatest },
    { path: '/booklet-builder', lastmod: DEFAULT_CONTENT_LASTMOD },
    { path: '/guides', lastmod: guideLatest },
    { path: '/about', lastmod: DEFAULT_CONTENT_LASTMOD },
    { path: '/privacy', lastmod: DEFAULT_CONTENT_LASTMOD },
  ];
  const coreEntries = INDEXABLE_LOCALES.flatMap((locale) =>
    coreRoutes.map((r) => buildEntry(prefix, locale, r.path, r.lastmod))
  );
  shards.push(...makeShardsFromEntries(prefix, 'core', 'core', coreEntries, chunkSize));

  // 2. Canonical prayer/text routes, sharded per locale for Search Console visibility & scale
  for (const locale of INDEXABLE_LOCALES) {
    const prayerEntries = PRAYERS.map((prayer) =>
      buildEntry(prefix, locale, `/${prayer.slug}`, DEFAULT_CONTENT_LASTMOD)
    );
    shards.push(
      ...makeShardsFromEntries(
        prefix,
        'prayers',
        `prayers-${locale}`,
        prayerEntries,
        chunkSize,
        locale
      )
    );
  }

  // 3. Long-form guides across all locales
  const guideEntries = INDEXABLE_LOCALES.flatMap((locale) =>
    GUIDES.map((guide) =>
      buildEntry(prefix, locale, `/guides/${guide.slug}`, guide.updatedAt || DEFAULT_CONTENT_LASTMOD)
    )
  );
  shards.push(...makeShardsFromEntries(prefix, 'guides', 'guides', guideEntries, chunkSize));

  // 4. Deity & Festival taxonomy hubs across all locales
  const taxonomyEntries = INDEXABLE_LOCALES.flatMap((locale) => [
    ...DEITIES.map((d) => buildEntry(prefix, locale, `/deity/${d.slug}`, DEFAULT_CONTENT_LASTMOD)),
    ...FESTIVALS.map((f) =>
      buildEntry(prefix, locale, `/festival/${f.slug}`, DEFAULT_CONTENT_LASTMOD)
    ),
  ]);
  shards.push(
    ...makeShardsFromEntries(prefix, 'taxonomies', 'taxonomies', taxonomyEntries, chunkSize)
  );

  return shards;
}

export function buildSitemapIndexXml(shards: readonly SitemapShard[]): string {
  const nodes = shards
    .map(
      (shard) => `  <sitemap>
    <loc>${escapeXml(shard.loc)}</loc>
    <lastmod>${escapeXml(shard.lastmod)}</lastmod>
  </sitemap>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${nodes}
</sitemapindex>
`;
}

export function buildSitemapUrlsetXml(shard: SitemapShard): string {
  const nodes = shard.entries
    .map((entry) => {
      const links = entry.alternates
        .map(
          (alt) =>
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
        )
        .join('\n');
      return `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
${links}
  </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${nodes}
</urlset>
`;
}
