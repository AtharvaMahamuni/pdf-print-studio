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
  { fromSlug: 'vaishnava-jana-to', toPath: '/vaishnava-jana-to-bhajan-pdf', label: 'Vaishnava Jana To' },
  { fromSlug: 'vaishnava-jana-to-pdf', toPath: '/vaishnava-jana-to-bhajan-pdf', label: 'Vaishnava Jana To PDF' },
  { fromSlug: 'vaishnav-jan-to', toPath: '/vaishnava-jana-to-bhajan-pdf', label: 'Vaishnava Jana To' },
  { fromSlug: 'shri-krishna-govind-hare-murari', toPath: '/shri-krishna-govind-hare-murari-pdf', label: 'Shri Krishna Govind Hare Murari' },
  { fromSlug: 'he-nath-narayan-vasudeva', toPath: '/shri-krishna-govind-hare-murari-pdf', label: 'He Nath Narayan Vasudeva' },
  { fromSlug: 'krishna-govind-hare-murari-pdf', toPath: '/shri-krishna-govind-hare-murari-pdf', label: 'Krishna Govind Hare Murari PDF' },
  { fromSlug: 'booklet', toPath: '/booklet-builder', label: 'Satsang Songbook Builder' },
  { fromSlug: 'guide', toPath: '/guides', label: 'Satsang Guides' },
];

export const CLIENT_LEGACY_REDIRECTS: Record<string, string> = {
  '/deity': '/',
  '/festival': '/',
  '/en': '/',
  ...Object.fromEntries(SITE_SLUG_REDIRECTS.map((r) => [`/${r.fromSlug}`, r.toPath])),
};

export const CROSS_SITE_HINT_SLUGS: Record<string, string> = {
  'sri-suktam': 'https://mantrapdf.in/sri-suktam-pdf/',
  'sri-suktam-pdf': 'https://mantrapdf.in/sri-suktam-pdf/',
  'ganpati-atharvashirsha': 'https://mantrapdf.in/ganpati-atharvashirsha-pdf/',
  'ganpati-atharvashirsha-pdf': 'https://mantrapdf.in/ganpati-atharvashirsha-pdf/',
  'gayatri-mantra-pdf': 'https://mantrapdf.in/gayatri-mantra-pdf/',
  'mahamrityunjaya-mantra-pdf': 'https://mantrapdf.in/mahamrityunjaya-mantra-pdf/',
  'sankatnashan-ganesh-stotra-pdf': 'https://mantrapdf.in/sankatnashan-ganesh-stotra-pdf/',
  'mahalakshmi-ashtakam-pdf': 'https://mantrapdf.in/mahalakshmi-ashtakam-pdf/',
  'sankat-mochan-hanuman-ashtak-pdf': 'https://mantrapdf.in/sankat-mochan-hanuman-ashtak-pdf/',
  'sukhkarta-dukhharta': 'https://aartipdf.in/sukhkarta-dukhharta-ganpati-aarti-pdf/',
  'sukhkarta-dukhharta-ganpati-aarti-pdf': 'https://aartipdf.in/sukhkarta-dukhharta-ganpati-aarti-pdf/',
  'ganesh-ji-ki-aarti-pdf': 'https://aartipdf.in/ganesh-ji-ki-aarti-pdf/',
  'durga-mata-ki-aarti-pdf': 'https://aartipdf.in/durga-mata-ki-aarti-pdf/',
  'lavthavti-vikrala-shiv-aarti-pdf': 'https://aartipdf.in/lavthavti-vikrala-shiv-aarti-pdf/',
  'shiv-ji-ki-aarti-pdf': 'https://aartipdf.in/shiv-ji-ki-aarti-pdf/',
  'mantra-pushpanjali-pdf': 'https://aartipdf.in/mantra-pushpanjali-pdf/',
  'hanuman-ji-ki-aarti-pdf': 'https://aartipdf.in/hanuman-ji-ki-aarti-pdf/',
  'hanuman-chalisa-pdf': 'https://aartipdf.in/hanuman-chalisa-pdf/',
  'laxmi-ji-ki-aarti-pdf': 'https://aartipdf.in/laxmi-ji-ki-aarti-pdf/',
  'aarti-kunj-bihari-ki-pdf': 'https://aartipdf.in/aarti-kunj-bihari-ki-pdf/',
  'om-jai-jagdish-hare-pdf': 'https://aartipdf.in/om-jai-jagdish-hare-pdf/',
  'jai-ambe-gauri-aarti-pdf': 'https://aartipdf.in/jai-ambe-gauri-aarti-pdf/',
};
