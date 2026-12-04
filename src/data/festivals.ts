import type { FestivalMeta } from '../types/devotional';

export const FESTIVALS: FestivalMeta[] = [
  {
    slug: 'ekadashi',
    name: { hi: 'एकादशी भजन संग्रह', mr: 'एकादशी वारी अभंग', en: 'Ekadashi & Warkari Satsang Songbook' },
    summary:
      'Print an auto-indexed Bhajan Mandal booklet combining Haripath, Sundar Te Dhyan, Achyutam Keshavam, and Vaishnava Jana To.',
    recommendedSlugs: ['haripath', 'sundar-te-dhyan', 'achyutam-keshavam', 'vaishnava-jana-to'],
  },
  {
    slug: 'janmashtami',
    name: { hi: 'कृष्ण जन्माष्टमी', mr: 'श्रीकृष्ण जन्माष्टमी', en: 'Krishna Janmashtami Bhajans' },
    summary:
      'Group singing collection featuring Achyutam Keshavam, Sundar Te Dhyan, and Haripath.',
    recommendedSlugs: ['achyutam-keshavam', 'sundar-te-dhyan', 'haripath'],
  },
];
