import type { APIRoute } from 'astro';
import { buildAiJson } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildAiJson(site);
