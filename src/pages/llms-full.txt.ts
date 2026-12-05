import type { APIRoute } from 'astro';
import { buildLlmsFullTxt } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildLlmsFullTxt(site);
