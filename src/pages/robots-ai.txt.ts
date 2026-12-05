import type { APIRoute } from 'astro';
import { buildRobotsAiTxt } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildRobotsAiTxt(site);
