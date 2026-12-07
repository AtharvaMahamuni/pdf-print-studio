import type { APIRoute } from 'astro';
import {
  buildSitemapUrlsetXml,
  getSitemapPrefix,
  getSitemapShards,
  type SitemapShard,
} from '../../lib/sitemaps';

export function getStaticPaths() {
  const prefix = getSitemapPrefix(import.meta.env.SITE ? new URL(import.meta.env.SITE) : undefined);
  return getSitemapShards(prefix).map((shard) => ({
    params: { shard: shard.shardId },
    props: { shard },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const shard = props.shard as SitemapShard;
  return new Response(buildSitemapUrlsetXml(shard), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
