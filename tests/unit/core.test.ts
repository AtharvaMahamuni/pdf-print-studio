import { describe, expect, it } from 'vitest';
import { PRAYERS } from '../../src/data/prayers';
import { buildTypstSource, docToPdfRenderDoc, serializePdfOptionsCacheKey } from '../../src/lib/typst-pdf';

describe('BhajanPDF content & Satsang TOC integrity', () => {
  it('all Bhajans and Abhangs use SEO -pdf slugs, 4-language verses, and Sant composer metadata', () => {
    for (const doc of PRAYERS) {
      expect(doc.slug.endsWith('-pdf')).toBe(true);
      expect(doc.composer?.length).toBeGreaterThan(0);
      expect(doc.segments.length).toBeGreaterThan(0);
      for (const seg of doc.segments) {
        expect(seg.hi.trim().length).toBeGreaterThan(0);
        expect(seg.mr.trim().length).toBeGreaterThan(0);
        expect(seg.hinglish.trim().length).toBeGreaterThan(0);
        expect(seg.en.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('auto-generates Satsang Songbook TOC when bundling 3+ items', () => {
    const typ = buildTypstSource({
      docs: PRAYERS.slice(0, 3).map(docToPdfRenderDoc),
      primaryLang: 'mr',
      layout: 'single',
      theme: 'temple-manuscript',
      siteBrand: 'BhajanPDF.in',
    });
    expect(typ).toContain('#outline(');
    expect(typ).toContain('Puja Booklet Contents');
    expect(typ).toContain('#link("https://bhajanpdf.in/")');
  });

  it('keeps footer homepage link and prayer colophon distinct and includes composer in English', () => {
    const first = docToPdfRenderDoc(PRAYERS[0]);
    const pageUrl = `https://bhajanpdf.in/${first.slug}`;
    const enSource = buildTypstSource({
      docs: [first],
      primaryLang: 'en',
      layout: 'single',
      theme: 'temple-manuscript',
      siteBrand: 'BhajanPDF.in',
      siteUrl: pageUrl,
    });

    expect(enSource).toContain('#link("https://bhajanpdf.in/")');
    expect(enSource).toContain(`#link("${pageUrl}")`);
    expect(enSource.match(/#link\(/g)?.length).toBe(2);
    expect(enSource).toContain('Tradition / Composer:');
    expect(serializePdfOptionsCacheKey({
      docs: [first],
      primaryLang: 'mr',
      layout: 'single',
      theme: 'temple-manuscript',
      fontSizePt: 11,
      siteUrl: pageUrl,
    })).toContain(first.slug);
  });
});
