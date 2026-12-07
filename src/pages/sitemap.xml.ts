import type { APIRoute } from 'astro';
import {
  buildSitemapIndexXml,
  getSitemapPrefix,
  getSitemapShards,
} from '../lib/sitemaps';

export const GET: APIRoute = ({ site }) => {
  const prefix = getSitemapPrefix(site);
  const shards = getSitemapShards(prefix);
  return new Response(buildSitemapIndexXml(shards), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
