import { describe, expect, it } from 'vitest';
import {
  buildSitemapIndexXml,
  buildSitemapUrlsetXml,
  chunkItems,
  getSitemapShards,
} from '../../src/lib/sitemaps';
import { SITE_CONFIG } from '../../src/data/site';

describe('Hierarchical scalable sitemaps', () => {
  it('generates root sitemapindex and sectioned child shards with hreflang alternates', () => {
    const shards = getSitemapShards(SITE_CONFIG.canonicalOrigin);
    const ids = shards.map((s) => s.shardId);
    expect(ids).toContain('core-1');
    expect(ids).toContain('prayers-en-1');
    expect(ids).toContain('prayers-hi-1');
    expect(ids).toContain('prayers-mr-1');
    expect(ids).not.toContain('prayers-hinglish-1');
    expect(ids).toContain('guides-1');
    expect(ids).not.toContain('taxonomies-1');

    const coreShard = shards.find((s) => s.shardId === 'core-1')!;
    expect(coreShard.entries.map((e) => e.loc)).toEqual([
      `${SITE_CONFIG.canonicalOrigin}/`,
      `${SITE_CONFIG.canonicalOrigin}/hi/`,
      `${SITE_CONFIG.canonicalOrigin}/mr/`,
    ]);

    const indexXml = buildSitemapIndexXml(shards);
    expect(indexXml).toContain('<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(indexXml).toContain(`${SITE_CONFIG.canonicalOrigin}/sitemaps/prayers-en-1.xml`);

    const urlsetXml = buildSitemapUrlsetXml(shards[0]);
    expect(urlsetXml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(urlsetXml).toContain('hreflang="hi"');
    expect(urlsetXml).toContain('hreflang="mr"');
    expect(urlsetXml).not.toContain('hreflang="hi-Latn"');
    expect(urlsetXml).toContain('hreflang="x-default"');
    expect(urlsetXml).not.toContain('/404');

    for (const shard of shards) {
      for (const entry of shard.entries) {
        expect(entry.loc.endsWith('/')).toBe(true);
        for (const alt of entry.alternates) {
          expect(alt.href.endsWith('/')).toBe(true);
        }
      }
    }
  });

  it('automatically shards collections when content scales past chunk size', () => {
    const scaled = getSitemapShards(SITE_CONFIG.canonicalOrigin, 2);
    const enPrayerShards = scaled.filter((s) => s.section === 'prayers' && s.locale === 'en');
    expect(enPrayerShards.length).toBeGreaterThanOrEqual(3);
    expect(enPrayerShards[0].shardId).toBe('prayers-en-1');
    expect(enPrayerShards[1].shardId).toBe('prayers-en-2');

    const parts = chunkItems(Array.from({ length: 25000 }, (_, i) => i), 10000);
    expect(parts.map((c) => c.length)).toEqual([10000, 10000, 5000]);
  });
});
