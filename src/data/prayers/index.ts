import type { DevotionalDocument } from '../../types/devotional';
import { haripath } from './haripath';
import { sundarTeDhyan } from './sundar-te-dhyan';
import { achyutamKeshavam } from './achyutam-keshavam';

export const PRAYERS: DevotionalDocument[] = [
  haripath,
  sundarTeDhyan,
  achyutamKeshavam,
];

export function getPrayerBySlug(slug: string): DevotionalDocument | undefined {
  return PRAYERS.find((p) => p.slug === slug);
}

export function getPrayersByDeity(deitySlug: string): DevotionalDocument[] {
  return PRAYERS.filter((p) => p.deitySlugs.includes(deitySlug));
}
