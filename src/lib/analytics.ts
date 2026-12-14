import type { PdfBuildOptions } from './typst-pdf';

export interface PdfAnalyticsDefaults {
  primaryLang?: string;
  layout?: string;
  theme?: string;
  fontSizePt?: number;
  includeWatermark?: boolean;
  includeAvartanGrid?: boolean;
  initialSlugs?: string[];
}

export interface PdfEventPayload {
  file_name: string;
  file_extension: 'pdf';
  pdf_slug: string;
  pdf_title: string;
  pdf_slugs: string;
  pdf_count: number;
  pdf_mode: 'single' | 'booklet';
  pdf_variant: 'default' | 'modified';
  is_customized: boolean;
  customization_flags: string;
  pdf_language: string;
  changed_default_lang: boolean;
  pdf_secondary_lang: string;
  pdf_layout: string;
  pdf_theme: string;
  pdf_font_pt: number;
  include_watermark: boolean;
  has_custom_header: boolean;
  avartan_rounds: number;
  site_brand: string;
  page_path: string;
  error_message?: string;
}

export function buildPdfAnalyticsPayload(
  opts: PdfBuildOptions,
  siteBrand: string,
  pagePath: string,
  defaults?: PdfAnalyticsDefaults
): PdfEventPayload {
  const isBooklet = opts.docs.length > 1;
  const pdfSlug = isBooklet ? 'puja-booklet' : (opts.docs[0]?.slug ?? 'unknown-pdf');
  const pdfSlugs = opts.docs.map((d) => d.slug).join(',');
  const pdfTitle = opts.docs.map((d) => d.titleEn).join(' + ') || pdfSlug;
  const fileName = `${pdfSlug}-${opts.primaryLang}.pdf`;

  const fontSizePt = opts.fontSizePt ?? 11;
  const includeWatermark = opts.includeWatermark ?? true;
  const hasCustomHeader = Boolean(opts.customHeader && opts.customHeader.trim().length > 0);
  const changedDefaultLang = defaults?.primaryLang ? opts.primaryLang !== defaults.primaryLang : false;
  const changedFont = fontSizePt !== (defaults?.fontSizePt ?? 11);
  const changedLayout = opts.layout !== (defaults?.layout ?? 'single');
  const changedTheme = opts.theme !== (defaults?.theme ?? 'temple-manuscript');
  const changedWatermark = includeWatermark !== (defaults?.includeWatermark ?? true);
  const changedAvartan = Boolean(opts.includeAvartanGrid) !== (defaults?.includeAvartanGrid ?? false);

  let changedBundle = false;
  if (defaults?.initialSlugs && defaults.initialSlugs.length > 0) {
    const initialSet = [...defaults.initialSlugs].sort().join(',');
    const currentSet = opts.docs.map((d) => d.slug).sort().join(',');
    changedBundle = currentSet !== initialSet;
  }

  const flags: string[] = [];
  if (changedDefaultLang) flags.push('language');
  if (changedFont) flags.push('font');
  if (changedLayout) flags.push('layout');
  if (changedTheme) flags.push('theme');
  if (changedWatermark) flags.push('no_art');
  if (hasCustomHeader) flags.push('header');
  if (changedAvartan) flags.push('avartan');
  if (changedBundle) flags.push('bundle');

  const isCustomized = flags.length > 0;

  return {
    file_name: fileName,
    file_extension: 'pdf',
    pdf_slug: pdfSlug,
    pdf_title: pdfTitle,
    pdf_slugs: pdfSlugs,
    pdf_count: opts.docs.length,
    pdf_mode: isBooklet ? 'booklet' : 'single',
    pdf_variant: isCustomized ? 'modified' : 'default',
    is_customized: isCustomized,
    customization_flags: isCustomized ? flags.join(',') : 'none',
    pdf_language: opts.primaryLang,
    changed_default_lang: changedDefaultLang,
    pdf_secondary_lang: opts.layout === 'single' ? 'none' : (opts.secondaryLang || 'en'),
    pdf_layout: opts.layout,
    pdf_theme: opts.theme,
    pdf_font_pt: fontSizePt,
    include_watermark: includeWatermark,
    has_custom_header: hasCustomHeader,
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
