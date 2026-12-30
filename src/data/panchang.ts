import type { SiteLocale } from '../types/devotional';

export function resolveTodayPanchang(date = new Date(), locale: SiteLocale = 'en') {
  const daysEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const daysHi = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  const daysMr = ['रविवार', 'सोमवार', 'मंगळवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
  const idx = date.getDay();
  const heading =
    locale === 'hi'
      ? `${daysHi[idx] || 'सोमवार'} · सत्संग एवं हरिपाठ भजन संग्रह`
      : locale === 'mr'
        ? `${daysMr[idx] || 'सोमवार'} · वारकरी अभंग व भजन संग्रह`
        : `${daysEn[idx] || 'Monday'} · Satsang & Abhang Songbook`;
  const slugs = ['haripath-abhang-pdf', 'sundar-te-dhyan-abhang-pdf', 'achyutam-keshavam-bhajan-pdf', 'vaishnava-jana-to-bhajan-pdf'];
  return {
    heading,
    subtitle: 'Bundle 3+ Bhajans or Abhangs to automatically generate a Cover Page + Table of Contents PDF.',
    slugs,
    builderUrl: `/booklet-builder/?kit=${slugs.join(',')}`,
  };
}
