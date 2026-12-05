import type { CrossSiteKitRef, DevotionalDocument, LanguageCode } from '../types/devotional';
import { getWatermarkSvg, resolveWatermarkTheme } from './sacred-graphics';

export type PdfLayoutMode = 'single' | 'dual-stacked' | 'dual-columns';
export type PdfPaperTheme = 'temple-manuscript' | 'minimal-print' | 'large-print';

export interface PdfRenderDoc {
  slug: string;
  titleHi: string;
  titleMr: string;
  titleEn: string;
  composer?: string;
  originLanguage: 'hi' | 'mr' | 'sa';
  segments: Array<{
    label?: string;
    hi: string;
    mr: string;
    hinglish: string;
    en: string;
  }>;
}

export interface PdfBuildOptions {
  docs: PdfRenderDoc[];
  primaryLang: LanguageCode;
  secondaryLang?: LanguageCode;
  layout: PdfLayoutMode;
  theme: PdfPaperTheme;
  customHeader?: string;
  footerNote?: string;
  includeAvartanGrid?: boolean;
  avartanGridCount?: 21 | 108;
  includeSatsangToc?: boolean;
  includeWatermark?: boolean;
  fontSizePt?: number;
  siteBrand?: string;
  siteUrl?: string;
}

function escapeTypstString(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function resolveSafeUrl(candidate: string | undefined, fallback: string): string {
  if (candidate && /^https?:\/\//i.test(candidate.trim())) {
    return candidate.trim();
  }
  return fallback;
}

export function escapeTypst(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\[/g, '\\[')
    .replace(/\]/g, '\\]')
    .replace(/#/g, '\\#')
    .replace(/\$/g, '\\$')
    .replace(/</g, '\\<')
    .replace(/>/g, '\\>')
    .replace(/\*/g, '\\*')
    .replace(/_/g, '\\_')
    .replace(/@/g, '\\@');
}

export function docToPdfRenderDoc(doc: DevotionalDocument): PdfRenderDoc {
  return {
    slug: doc.slug,
    titleHi: doc.titles.hi,
    titleMr: doc.titles.mr,
    titleEn: doc.titles.en,
    composer: doc.composer,
    originLanguage: doc.originLanguage,
    segments: doc.segments.map((s) => ({
      label: s.label,
      hi: s.hi,
      mr: s.mr,
      hinglish: s.hinglish,
      en: s.en,
    })),
  };
}

export function kitRefToPdfRenderDoc(ref: CrossSiteKitRef): PdfRenderDoc {
  return {
    slug: ref.slug,
    titleHi: ref.titleHi,
    titleMr: ref.titleMr,
    titleEn: ref.titleEn,
    originLanguage: ref.originLanguage,
    segments: ref.segments.map((s) => ({
      label: s.label,
      hi: s.hi,
      mr: s.mr,
      hinglish: s.hinglish,
      en: s.en,
    })),
  };
}

function langFontExpr(lang: LanguageCode, useSans: boolean): string {
  if (lang === 'hi' || lang === 'mr') {
    return useSans ? '("Noto Sans Devanagari", "Noto Sans")' : '("Noto Serif Devanagari", "Noto Sans")';
  }
  return '("Noto Sans", "Noto Serif Devanagari")';
}

function getTitleForLang(doc: PdfRenderDoc, lang: LanguageCode): string {
  if (lang === 'mr') return doc.titleMr;
  if (lang === 'hi') return doc.titleHi;
  return doc.titleEn;
}

export function buildTypstSource(opts: PdfBuildOptions): string {
  const isLarge = opts.theme === 'large-print' || (opts.fontSizePt ?? 11) >= 13.5;
  const isMinimal = opts.theme === 'minimal-print';
  const useSans = isMinimal;
  const pt = opts.fontSizePt ?? (opts.theme === 'large-print' ? 14 : 11);
  const baseSize = `${pt}pt`;
  const margin = pt <= 10 ? '12mm' : pt >= 13.5 ? '15mm' : '14mm';
  const leading = pt <= 10 ? '0.68em' : pt >= 13.5 ? '0.78em' : '0.72em';
  const segBottomInset = pt <= 10 ? '4pt' : pt >= 13.5 ? '7pt' : '5pt';
  const secondaryLang = opts.secondaryLang && opts.secondaryLang !== opts.primaryLang
    ? opts.secondaryLang
    : 'en';
  const showToc = opts.includeSatsangToc ?? opts.docs.length >= 3;
  const brand = opts.siteBrand || 'BhajanPDF.in';
  const siteUrl = resolveSafeUrl(
    opts.siteUrl,
    'https://atharvamahamuni.github.io/pdf-print-studio/'
  );
  const safeHref = escapeTypstString(siteUrl);
  const withWatermark = opts.includeWatermark ?? opts.theme !== 'minimal-print';
  const hasBorder = opts.theme === 'temple-manuscript';

  let pageBorder = '';
  if (withWatermark && hasBorder) {
    pageBorder =
      'background: [#place(bottom + right, dx: -10mm, dy: -13mm, image("/sacred-watermark.svg", width: 66mm)) #place(center + horizon, box(width: 100%, height: 100%, inset: 8mm)[#rect(width: 100%, height: 100%, stroke: 0.7pt + rgb("#b83a00"), radius: 4pt)])],';
  } else if (withWatermark) {
    pageBorder = 'background: place(bottom + right, dx: -10mm, dy: -13mm, image("/sacred-watermark.svg", width: 66mm)),';
  } else if (hasBorder) {
    pageBorder = 'background: rect(width: 100%, height: 100%, inset: 8mm, stroke: 0.7pt + rgb("#b83a00"), radius: 4pt),';
  }

  const lines: string[] = [
    `#set page(paper: "a4", margin: (x: ${margin}, y: ${margin}), ${pageBorder} footer: context [#set text(size: 8.5pt, fill: rgb("#5a574f"), font: ("Noto Sans", "Noto Sans Devanagari")); #grid(columns: (1fr, auto), align: (left, right), [#link("${safeHref}")[#text(fill: rgb("#b83a00"))[${escapeTypst(opts.footerNote || brand)} · #underline[${escapeTypst(siteUrl)}]]]], [Page #counter(page).display()])])`,
    `#set text(size: ${baseSize}, fill: rgb("#1f1e18"), font: ${langFontExpr(opts.primaryLang, useSans)})`,
    `#set par(leading: ${leading}, justify: false)`,
  ];

  if (opts.customHeader?.trim()) {
    lines.push(
      `#align(center)[#text(size: 10pt, weight: "bold", fill: rgb("#b83a00"), font: ("Noto Sans", "NotoSerifDevanagari", "Noto Sans Devanagari"))[${escapeTypst(opts.customHeader.trim())}]]`
    );
    lines.push(`#v(4pt)`);
  }

  if (opts.theme === 'temple-manuscript') {
    lines.push(
      `#align(center)[#text(size: 11pt, fill: rgb("#b83a00"), font: ("Noto Serif Devanagari", "Noto Sans"))[॥ श्री गणेशाय नमः ॥]]`
    );
    lines.push(`#line(length: 100%, stroke: 0.6pt + rgb("#cfcdc4"))`);
    lines.push(`#v(6pt)`);
  }

  if (showToc && opts.docs.length >= 2) {
    lines.push(
      `#heading(level: 1, outlined: false)[#text(size: 15pt, font: ("Noto Sans", "Noto Serif Devanagari"))[Puja Booklet Contents]]`
    );
    lines.push(`#outline(title: none, indent: 1em)`);
    lines.push(`#pagebreak(weak: true)`);
  }

  opts.docs.forEach((doc, docIdx) => {
    if (docIdx > 0) lines.push(`#pagebreak(weak: true)`);
    const headingTitle = getTitleForLang(doc, opts.primaryLang);
    lines.push(
      `#heading(level: 1)[#text(size: ${isLarge ? '17pt' : '15pt'}, font: ${langFontExpr(opts.primaryLang, useSans)})[${escapeTypst(headingTitle)}]]`
    );
    if (opts.primaryLang !== 'en') {
      // Quiet English subtitle under Devanagari/Hinglish title
      lines.push(
        `#text(size: 9.5pt, fill: rgb("#5a574f"), font: ("Noto Sans",))[${escapeTypst(doc.titleEn)}${doc.composer ? ` · ${escapeTypst(doc.composer)}` : ''}]`
      );
    }
    lines.push(`#v(6pt)`);

    for (const seg of doc.segments) {
      const pText = seg[opts.primaryLang];
      const sText = seg[secondaryLang];
      if (seg.label) {
        lines.push(
          `#text(size: 8.5pt, fill: rgb("#5a574f"), font: ("Noto Sans",))[${escapeTypst(seg.label)}]`
        );
        lines.push(`#v(2pt)`);
      }

      if (opts.layout === 'dual-columns') {
        lines.push(
          `#block(breakable: false, inset: (bottom: ${segBottomInset}))[#grid(columns: (1fr, 1fr), column-gutter: 12pt, [#set text(font: ${langFontExpr(opts.primaryLang, useSans)}); ${escapeTypst(pText).replace(/\n/g, ' \\\n')}], [#set text(size: ${isLarge ? '11.5pt' : `${Math.max(8.5, pt - 1.2)}pt`}, fill: rgb("#3c3a35"), font: ${langFontExpr(secondaryLang, useSans)}); ${escapeTypst(sText).replace(/\n/g, ' \\\n')}])]`
        );
      } else if (opts.layout === 'dual-stacked') {
        lines.push(
          `#block(breakable: false, inset: (bottom: ${segBottomInset}))[#text(font: ${langFontExpr(opts.primaryLang, useSans)})[${escapeTypst(pText).replace(/\n/g, ' \\\n')}] #v(3pt) #text(size: ${isLarge ? '11.5pt' : `${Math.max(8.5, pt - 1.2)}pt`}, fill: rgb("#52504a"), font: ${langFontExpr(secondaryLang, useSans)})[${escapeTypst(sText).replace(/\n/g, ' \\\n')}]]`
        );
      } else {
        lines.push(
          `#block(breakable: false, inset: (bottom: ${segBottomInset}))[#text(font: ${langFontExpr(opts.primaryLang, useSans)})[${escapeTypst(pText).replace(/\n/g, ' \\\n')}]]`
        );
      }
      lines.push(`#line(length: 100%, stroke: 0.4pt + rgb("#efeee8"))`);
    }
  });

  if (opts.includeAvartanGrid) {
    const total = opts.avartanGridCount || 21;
    const cols = total === 108 ? 12 : 7;
    const cells = Array.from({ length: total }, (_, i) => `[${i + 1}]`).join(', ');
    lines.push(`#v(10pt)`);
    lines.push(
      `#block(breakable: false)[#text(size: 10pt, weight: "bold", font: ("Noto Sans",))[${total}-Avartan / Japa Recitation Tracker] #v(4pt) #grid(columns: (${Array(cols).fill('1fr').join(', ')}), gutter: 4pt, ..(${cells}).map(n => box(width: 100%, height: 18pt, stroke: 0.6pt + rgb("#cfcdc4"), radius: 2pt, inset: 3pt)[#align(center + horizon)[#text(size: 8pt, font: ("Noto Sans",))[#n]]]))]`
    );
  }

  lines.push(`#v(10pt)`);
  lines.push(
    `#align(center)[#link("${safeHref}")[#text(size: 8.5pt, fill: rgb("#b83a00"), font: ("Noto Sans",))[Read online & create custom devotional PDFs at #underline[${escapeTypst(siteUrl)}]]]]`
  );

  return lines.join('\n');
}

let typstReady: Promise<typeof import('@myriaddreamin/typst.ts')['$typst']> | null = null;

async function ensureTypstInitialized(basePath: string) {
  if (typstReady) return typstReady;
  typstReady = (async () => {
    const normalizedBase = basePath.endsWith('/') ? basePath : `${basePath}/`;
    const [{ $typst, TypstSnippet }] = await Promise.all([
      import('@myriaddreamin/typst.ts/dist/esm/contrib/snippet.mjs'),
    ]);

    const fontUrls = [
      `${normalizedBase}pdf-assets/NotoSerifDevanagari-Regular.ttf`,
      `${normalizedBase}pdf-assets/NotoSerifDevanagari-Bold.ttf`,
      `${normalizedBase}pdf-assets/NotoSansDevanagari-Regular.ttf`,
      `${normalizedBase}pdf-assets/NotoSans-Regular.ttf`,
    ];

    const fontBuffers = await Promise.all(
      fontUrls.map(async (url) => {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to fetch font ${url}`);
        return new Uint8Array(await res.arrayBuffer());
      })
    );

    $typst.setCompilerInitOptions({
      getModule: () => `${normalizedBase}pdf-assets/typst_ts_web_compiler_bg.wasm`,
    });
    $typst.setRendererInitOptions({
      getModule: () => `${normalizedBase}pdf-assets/typst_ts_renderer_bg.wasm`,
    });
    $typst.use(
      TypstSnippet.disableDefaultFontAssets(),
      TypstSnippet.preloadFonts(fontBuffers)
    );

    return $typst;
  })();
  return typstReady;
}

async function prepareWatermarkShadow(
  $typst: Awaited<ReturnType<typeof ensureTypstInitialized>>,
  opts: PdfBuildOptions
): Promise<void> {
  const withWatermark = opts.includeWatermark ?? opts.theme !== 'minimal-print';
  if (!withWatermark) return;
  const theme = resolveWatermarkTheme(opts.docs, opts.siteBrand);
  const svgBytes = new TextEncoder().encode(getWatermarkSvg(theme));
  await $typst.mapShadow('/sacred-watermark.svg', svgBytes);
}

export async function renderTypstSvgPreview(
  opts: PdfBuildOptions,
  basePath = '/'
): Promise<string> {
  const $typst = await ensureTypstInitialized(basePath);
  await prepareWatermarkShadow($typst, opts);
  const mainContent = buildTypstSource(opts);
  return $typst.svg({ mainContent });
}

export async function compileTypstPdfBytes(
  opts: PdfBuildOptions,
  basePath = '/'
): Promise<Uint8Array> {
  const $typst = await ensureTypstInitialized(basePath);
  await prepareWatermarkShadow($typst, opts);
  const mainContent = buildTypstSource(opts);
  const bytes = await $typst.pdf({ mainContent });
  if (!bytes) throw new Error('Typst failed to generate PDF bytes.');
  return bytes;
}
