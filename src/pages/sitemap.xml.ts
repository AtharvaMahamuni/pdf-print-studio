import type { APIRoute } from 'astro';
import { PRAYERS } from '../data/prayers';
import { DEITIES } from '../data/deities';
import { FESTIVALS } from '../data/festivals';
import { GUIDES } from '../data/guides';
import { SITE_CONFIG } from '../data/site';
import { SITE_LOCALES, localizedPath } from '../data/locales';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || SITE_CONFIG.canonicalOrigin).replace(/\/$/, '');
  const base = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = `${origin}${base}`;

  const baseRoutes = [
    '/',
    '/booklet-builder',
    '/guides',
    '/about',
    '/privacy',
    ...PRAYERS.map((p) => `/${p.slug}`),
    ...DEITIES.map((d) => `/deity/${d.slug}`),
    ...FESTIVALS.map((f) => `/festival/${f.slug}`),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
  ];

  const allPaths = SITE_LOCALES.flatMap((loc) => baseRoutes.map((r) => localizedPath(loc, r)));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths.map((p) => `  <url><loc>${prefix}${p}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
