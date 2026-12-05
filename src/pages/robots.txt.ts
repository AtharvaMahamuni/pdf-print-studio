import type { APIRoute } from 'astro';
import { buildRobotsTxt } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildRobotsTxt(site);
