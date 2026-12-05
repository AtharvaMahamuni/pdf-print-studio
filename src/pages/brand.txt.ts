import type { APIRoute } from 'astro';
import { buildBrandTxt } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildBrandTxt(site);
