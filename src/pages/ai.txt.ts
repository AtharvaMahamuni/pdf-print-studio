import type { APIRoute } from 'astro';
import { buildAiTxt } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildAiTxt(site);
