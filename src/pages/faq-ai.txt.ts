import type { APIRoute } from 'astro';
import { buildFaqAiTxt } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildFaqAiTxt(site);
