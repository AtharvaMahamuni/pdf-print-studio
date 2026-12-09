import type { PdfBuildOptions } from './typst-pdf';

export interface PdfEventPayload {
  file_name: string;
  file_extension: 'pdf';
  pdf_slug: string;
  pdf_title: string;
  pdf_slugs: string;
  pdf_count: number;
  pdf_mode: 'single' | 'booklet';
  pdf_language: string;
  pdf_secondary_lang: string;
  pdf_layout: string;
  pdf_theme: string;
  pdf_font_pt: number;
  avartan_rounds: number;
  site_brand: string;
  page_path: string;
  error_message?: string;
}

export function buildPdfAnalyticsPayload(
  opts: PdfBuildOptions,
  siteBrand: string,
  pagePath: string
): PdfEventPayload {
  const isBooklet = opts.docs.length > 1;
  const pdfSlug = isBooklet ? 'puja-booklet' : (opts.docs[0]?.slug ?? 'unknown-pdf');
  const pdfSlugs = opts.docs.map((d) => d.slug).join(',');
  const pdfTitle = opts.docs.map((d) => d.titleEn).join(' + ') || pdfSlug;
  const fileName = `${pdfSlug}-${opts.primaryLang}.pdf`;

  return {
    file_name: fileName,
    file_extension: 'pdf',
    pdf_slug: pdfSlug,
    pdf_title: pdfTitle,
    pdf_slugs: pdfSlugs,
    pdf_count: opts.docs.length,
    pdf_mode: isBooklet ? 'booklet' : 'single',
    pdf_language: opts.primaryLang,
    pdf_secondary_lang: opts.layout === 'single' ? 'none' : (opts.secondaryLang || 'en'),
    pdf_layout: opts.layout,
    pdf_theme: opts.theme,
    pdf_font_pt: opts.fontSizePt ?? 11,
    avartan_rounds: opts.includeAvartanGrid ? (opts.avartanGridCount ?? 21) : 0,
    site_brand: siteBrand,
    page_path: pagePath,
  };
}

export function trackAnalyticsEvent(
  eventName: string,
  params: Record<string, string | number | boolean | undefined>
): void {
  const cleanParams: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined) cleanParams[k] = v;
  }

  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<unknown>;
  };
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, cleanParams);
  } else {
    w.dataLayer.push(['event', eventName, cleanParams]);
  }
  w.dataLayer.push({ event: `dl_${eventName}`, ...cleanParams });
}
