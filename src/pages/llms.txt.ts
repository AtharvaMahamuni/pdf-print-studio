import type { APIRoute } from 'astro';
import { buildLlmsTxt } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildLlmsTxt(site);
