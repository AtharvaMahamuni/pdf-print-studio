import type { CrossSiteKitRef, DevotionalDocument, LanguageCode } from '../types/devotional';
import { getWatermarkSvg, resolveWatermarkTheme } from './sacred-graphics';
import { compileWithProgress, renderSvgWithProgress, type TypstLoadProgress } from './typst-assets-cache';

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

export type PdfProgressUpdate = TypstLoadProgress;

function escapeTypstString(str: string): string {
  return str.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function resolveSafeUrl(candidate: string | undefined, fallback: string): string {
  if (candidate && /^https?:\/\//i.test(candidate.trim())) {
    return candidate.trim();
  }
  return fallback;
}

export function resolveHomeOrigin(siteUrl: string, fallbackOrigin: string): string {
  try {
    const parsed = new URL(siteUrl);
    return `${parsed.origin}/`;
  } catch {
    return fallbackOrigin;
  }
}

export function resolveDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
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

function cleanPrintableTitle(title: string): string {
  return title
    .replace(/\bPDF\s*:\s*/gi, ': ')
    .replace(/\s*\bPDF\b\s*/gi, ' ')
    .replace(/\s+:/g, ':')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function getTitleForLang(doc: PdfRenderDoc, lang: LanguageCode): string {
  if (lang === 'mr') return doc.titleMr;
  if (lang === 'hi') return doc.titleHi;
  return cleanPrintableTitle(doc.titleEn);
}

function formatComposerAttribution(composer: string, lang: LanguageCode): string {
  if (lang === 'hi' || lang === 'mr') return `रचना: ${composer}`;
  if (lang === 'hinglish') return `Rachana: ${composer}`;
  return `Tradition / Composer: ${composer}`;
}

export function serializePdfOptionsCacheKey(opts: PdfBuildOptions): string {
  return JSON.stringify({
    slugs: opts.docs.map((d) => d.slug),
    primaryLang: opts.primaryLang,
    secondaryLang: opts.layout === 'single' ? 'none' : (opts.secondaryLang || 'en'),
    layout: opts.layout,
    theme: opts.theme,
    customHeader: opts.customHeader?.trim() || '',
    footerNote: opts.footerNote || '',
    includeAvartanGrid: Boolean(opts.includeAvartanGrid),
    avartanGridCount: opts.avartanGridCount || 21,
    includeWatermark: opts.includeWatermark ?? opts.theme !== 'minimal-print',
    fontSizePt: opts.fontSizePt ?? 11,
    siteUrl: opts.siteUrl || '',
  });
}

export function resolveWatermarkSvgForOptions(opts: PdfBuildOptions): string | undefined {
  const withWatermark = opts.includeWatermark ?? opts.theme !== 'minimal-print';
  if (!withWatermark) return undefined;
  const theme = resolveWatermarkTheme(opts.docs, opts.siteBrand);
  return getWatermarkSvg(theme);
}

export function buildTypstSource(opts: PdfBuildOptions): string {
  const isLarge = opts.theme === 'large-print' || (opts.fontSizePt ?? 11) >= 13.5;
  const isMinimal = opts.theme === 'minimal-print';
  const useSans = isMinimal;
  const pt = opts.fontSizePt ?? (opts.theme === 'large-print' ? 14 : 11);
  const baseSize = `${pt}pt`;
  const xMargin = pt <= 10 ? '13mm' : pt >= 13.5 ? '16mm' : '15mm';
  const topMargin = pt <= 10 ? '13mm' : pt >= 13.5 ? '16mm' : '15mm';
  const bottomMargin = '18mm';
  const leading = pt <= 10 ? '0.68em' : pt >= 13.5 ? '0.78em' : '0.72em';
  const segBottomInset = pt <= 10 ? '4pt' : pt >= 13.5 ? '7pt' : '5pt';
  const secondaryLang = opts.secondaryLang && opts.secondaryLang !== opts.primaryLang
    ? opts.secondaryLang
    : 'en';
  const showToc = opts.includeSatsangToc ?? opts.docs.length >= 3;
  const brand = opts.siteBrand || 'BhajanPDF.in';
  const fallbackOrigin = 'https://bhajanpdf.in/';
  const pageUrl = resolveSafeUrl(opts.siteUrl, fallbackOrigin);
  const homeUrl = resolveHomeOrigin(pageUrl, fallbackOrigin);
  const safeHomeHref = escapeTypstString(homeUrl);
  const safePageHref = escapeTypstString(pageUrl);
  const homeDisplay = opts.footerNote || brand || resolveDisplayUrl(homeUrl);
  const pageDisplay = resolveDisplayUrl(pageUrl);
  const withWatermark = opts.includeWatermark ?? opts.theme !== 'minimal-print';
  const hasBorder = opts.theme === 'temple-manuscript';

  // Inner box ends at bottom: 13.5mm so the compact page footer sits neatly BELOW the bottom border line
  let pageBorder = '';
  if (withWatermark && hasBorder) {
    pageBorder =
      'background: [#place(bottom + right, dx: -11mm, dy: -16mm, image("/sacred-watermark.svg", width: 48mm)) #place(top + left, box(width: 100%, height: 100%, inset: (top: 7mm, x: 7mm, bottom: 13.5mm))[#rect(width: 100%, height: 100%, stroke: 0.65pt + rgb("#c4511a"), radius: 3pt)])],';
  } else if (withWatermark) {
    pageBorder = 'background: place(bottom + right, dx: -11mm, dy: -16mm, image("/sacred-watermark.svg", width: 48mm)),';
  } else if (hasBorder) {
    pageBorder =
      'background: place(top + left, box(width: 100%, height: 100%, inset: (top: 7mm, x: 7mm, bottom: 13.5mm))[#rect(width: 100%, height: 100%, stroke: 0.65pt + rgb("#c4511a"), radius: 3pt)]),';
  }

  const colophonPrefix =
    opts.primaryLang === 'hi' || opts.primaryLang === 'mr'
      ? 'ऑनलाइन वाचन व कस्टम PDF: '
      : opts.primaryLang === 'hinglish'
        ? 'Online path aur custom PDF: '
        : 'Read & customize this PDF: ';

  const lines: string[] = [
    `#set page(paper: "a4", margin: (top: ${topMargin}, bottom: ${bottomMargin}, left: ${xMargin}, right: ${xMargin}), footer-descent: 7.5mm, ${pageBorder} footer: context [#set text(size: 7.5pt, fill: rgb("#6c685f"), font: ("Noto Sans", "Noto Sans Devanagari")); ${hasBorder ? '' : '#line(length: 100%, stroke: 0.4pt + rgb("#dcd9ce")); #v(2pt); '}#grid(columns: (1fr, auto), align: (left, right), [#link("${safeHomeHref}")[#text(fill: rgb("#b83a00"), weight: "medium")[${escapeTypst(homeDisplay)}]]], [Page #counter(page).display("1 of 1", both: true)])])`,
    `#set text(size: ${baseSize}, fill: rgb("#1f1e18"), font: ${langFontExpr(opts.primaryLang, useSans)})`,
    `#set par(leading: ${leading}, justify: false)`,
  ];

  if (opts.customHeader?.trim()) {
    lines.push(
      `#align(center)[#text(size: 10pt, weight: "bold", fill: rgb("#b83a00"), font: ("Noto Sans", "Noto Serif Devanagari", "Noto Sans Devanagari"))[${escapeTypst(opts.customHeader.trim())}]]`
    );
    lines.push(`#v(3pt)`);
  }

  if (opts.theme === 'temple-manuscript' || opts.theme === 'large-print') {
    lines.push(
      `#align(center)[#text(size: 9.5pt, fill: rgb("#b83a00"), font: ("Noto Serif Devanagari", "Noto Sans"))[॥ श्री गणेशाय नमः ॥]]`
    );
    lines.push(`#align(center)[#line(length: 34%, stroke: 0.6pt + rgb("#dfc2a2"))]`);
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
    const cleanSubtitle = cleanPrintableTitle(doc.titleEn);
    lines.push(
      `#block(width: 100%, inset: (bottom: 10pt))[#align(center)[#heading(level: 1)[#text(size: ${isLarge ? '17.5pt' : '16pt'}, weight: "bold", font: ${langFontExpr(opts.primaryLang, useSans)})[${escapeTypst(headingTitle)}]]${opts.primaryLang !== 'en' ? ` #v(-1pt) #text(size: 9.5pt, fill: rgb("#4b4840"), font: ("Noto Sans",))[${escapeTypst(cleanSubtitle)}]` : ''}${doc.composer ? ` #v(2pt) #text(size: 8.5pt, style: "italic", fill: rgb("#6c685f"), font: ("Noto Sans", "Noto Sans Devanagari"))[${escapeTypst(formatComposerAttribution(doc.composer, opts.primaryLang))}]` : ''} #v(5pt) #line(length: 28%, stroke: 0.45pt + rgb("#dcd9ce"))]]`
    );

    doc.segments.forEach((seg, segIdx) => {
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
      if (segIdx < doc.segments.length - 1) {
        lines.push(`#line(length: 100%, stroke: 0.4pt + rgb("#efeee8"))`);
      }
    });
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

  if (pageUrl !== homeUrl) {
    lines.push(
      `#block(breakable: false)[#v(8pt) #line(length: 100%, stroke: 0.4pt + rgb("#e5e3da")) #v(4pt) #align(center)[#link("${safePageHref}")[#text(size: 7.5pt, fill: rgb("#6c685f"), font: ("Noto Sans", "Noto Sans Devanagari"))[${escapeTypst(colophonPrefix)}]#text(size: 7.5pt, fill: rgb("#b83a00"), font: ("Noto Sans",))[#underline[${escapeTypst(pageDisplay)}]]]]]`
    );
  }

  return lines.join('\n');
}

export async function renderTypstSvgPreview(
  opts: PdfBuildOptions,
  basePath = '/',
  onProgress?: (update: PdfProgressUpdate) => void
): Promise<string> {
  const mainContent = buildTypstSource(opts);
  const watermarkSvg = resolveWatermarkSvgForOptions(opts);
  return renderSvgWithProgress(mainContent, watermarkSvg, basePath, onProgress);
}

export async function compileTypstPdfBytes(
  opts: PdfBuildOptions,
  basePath = '/',
  onProgress?: (update: PdfProgressUpdate) => void
): Promise<Uint8Array> {
  const mainContent = buildTypstSource(opts);
  const watermarkSvg = resolveWatermarkSvgForOptions(opts);
  return compileWithProgress(mainContent, watermarkSvg, basePath, onProgress);
}
