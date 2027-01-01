export interface SlugRedirect {
  fromSlug: string;
  toPath: string;
  label: string;
}

export const SITE_SLUG_REDIRECTS: SlugRedirect[] = [
  { fromSlug: 'achyutam-keshavam', toPath: '/achyutam-keshavam-bhajan-pdf', label: 'Achyutam Keshavam' },
  { fromSlug: 'achyutam-keshavam-pdf', toPath: '/achyutam-keshavam-bhajan-pdf', label: 'Achyutam Keshavam PDF' },
  { fromSlug: 'achyutam-keshavam-bhajan', toPath: '/achyutam-keshavam-bhajan-pdf', label: 'Achyutam Keshavam Bhajan' },
  { fromSlug: 'haripath', toPath: '/haripath-abhang-pdf', label: 'Sampurna Haripath' },
  { fromSlug: 'haripath-pdf', toPath: '/haripath-abhang-pdf', label: 'Haripath PDF' },
  { fromSlug: 'haripath-abhang', toPath: '/haripath-abhang-pdf', label: 'Haripath Abhang' },
  { fromSlug: 'dnyaneshwar-haripath', toPath: '/haripath-abhang-pdf', label: 'Dnyaneshwar Haripath' },
  { fromSlug: 'sundar-te-dhyan', toPath: '/sundar-te-dhyan-abhang-pdf', label: 'Sundar Te Dhyan' },
  { fromSlug: 'sundar-te-dhyan-pdf', toPath: '/sundar-te-dhyan-abhang-pdf', label: 'Sundar Te Dhyan PDF' },
  { fromSlug: 'sundar-te-dhyan-abhang', toPath: '/sundar-te-dhyan-abhang-pdf', label: 'Sundar Te Dhyan Abhang' },
  { fromSlug: 'vaishnava-jana-to', toPath: '/', label: 'Vaishnava Jana To' },
  { fromSlug: 'vaishnava-jana-to-pdf', toPath: '/', label: 'Vaishnava Jana To PDF' },
  { fromSlug: 'vaishnav-jan-to', toPath: '/', label: 'Vaishnava Jana To' },
  { fromSlug: 'vaishnava-jana-to-bhajan-pdf', toPath: '/', label: 'Vaishnava Jana To Bhajan PDF' },
  { fromSlug: 'shri-krishna-govind-hare-murari', toPath: '/', label: 'Shri Krishna Govind Hare Murari' },
  { fromSlug: 'he-nath-narayan-vasudeva', toPath: '/', label: 'He Nath Narayan Vasudeva' },
  { fromSlug: 'krishna-govind-hare-murari-pdf', toPath: '/', label: 'Krishna Govind Hare Murari PDF' },
  { fromSlug: 'shri-krishna-govind-hare-murari-pdf', toPath: '/', label: 'Shri Krishna Govind Hare Murari PDF' },
  { fromSlug: 'booklet', toPath: '/booklet-builder', label: 'Satsang Songbook Builder' },
  { fromSlug: 'guide', toPath: '/guides', label: 'Satsang Guides' },
];

export const CLIENT_LEGACY_REDIRECTS: Record<string, string> = {
  '/deity': '/',
  '/festival': '/',
  '/en': '/',
  ...Object.fromEntries(SITE_SLUG_REDIRECTS.map((r) => [`/${r.fromSlug}`, r.toPath])),
};
