import type { DevotionalDocument } from '../../types/devotional';
import { haripath } from './haripath';
import { sundarTeDhyan } from './sundar-te-dhyan';
import { achyutamKeshavam } from './achyutam-keshavam';
import { vaishnavaJanaTo } from './vaishnava-jana-to';
import { shriKrishnaGovindHareMurari } from './shri-krishna-govind-hare-murari';

export const PRAYERS: DevotionalDocument[] = [
  haripath,
  sundarTeDhyan,
  achyutamKeshavam,
  vaishnavaJanaTo,
  shriKrishnaGovindHareMurari,
];

export function getPrayerBySlug(slug: string): DevotionalDocument | undefined {
  return PRAYERS.find((p) => p.slug === slug);
}

export function getPrayersByDeity(deitySlug: string): DevotionalDocument[] {
  return PRAYERS.filter((p) => p.deitySlugs.includes(deitySlug));
}
