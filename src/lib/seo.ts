import type { QaItem, SiteLocale } from '../types/devotional';

export const EDITORIAL_PUBLISHED_DATE = '2026-12-04';
export const EDITORIAL_UPDATED_DATE = '2026-12-06';

export function resolveQa(
  item: { qa?: QaItem[]; qaByLocale?: Partial<Record<SiteLocale, QaItem[]>> },
  locale: SiteLocale
): QaItem[] {
  const localized = item.qaByLocale?.[locale];
  if (localized && localized.length > 0) return localized;
  return item.qa || [];
}

export function faqHeadingForLocale(locale: SiteLocale): string {
  if (locale === 'hi') return 'अक्सर पूछे जाने वाले प्रश्न (FAQ)';
  if (locale === 'mr') return 'नेहमी विचारले जाणारे प्रश्न (FAQ)';
  return 'Frequently Asked Questions';
}
