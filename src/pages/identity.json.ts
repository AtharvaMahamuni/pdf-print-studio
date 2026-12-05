import type { APIRoute } from 'astro';
import { buildIdentityJson } from '../lib/discovery';

export const GET: APIRoute = ({ site }) => buildIdentityJson(site);
