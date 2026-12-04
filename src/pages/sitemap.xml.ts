import type { APIRoute } from 'astro';
import { PRAYERS } from '../data/prayers';
import { DEITIES } from '../data/deities';
import { FESTIVALS } from '../data/festivals';
import { SITE_CONFIG } from '../data/site';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || SITE_CONFIG.canonicalOrigin).replace(/\/$/, '');
  const base = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = `${origin}${base}`;

  const paths = [
    '/',
    '/booklet-builder',
    '/about',
    '/privacy',
    ...PRAYERS.flatMap((p) => [`/${p.slug}`, `/${p.pdfSlug}`]),
    ...DEITIES.map((d) => `/deity/${d.slug}`),
    ...FESTIVALS.map((f) => `/festival/${f.slug}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${prefix}${p === '/' ? '/' : p}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
