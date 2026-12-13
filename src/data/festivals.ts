import type { FestivalMeta } from '../types/devotional';

export const FESTIVALS: FestivalMeta[] = [
  {
    slug: 'ekadashi',
    name: { hi: 'एकादशी भजन संग्रह', mr: 'एकादशी वारी अभंग', en: 'Ekadashi & Warkari Satsang Songbook' },
    summary:
      'Print an auto-indexed Bhajan Mandal booklet combining Haripath, Sundar Te Dhyan, Achyutam Keshavam, and Vaishnava Jana To.',
    recommendedSlugs: ['haripath-abhang-pdf', 'sundar-te-dhyan-abhang-pdf', 'achyutam-keshavam-bhajan-pdf', 'vaishnava-jana-to-bhajan-pdf'],
    guideNote:
      'Whether observing Ashadhi, Kartiki, Nirjala, or Dev Uthani Ekadashi, bundling these four hymns produces a complete satsang PDF booklet with Cover Page and Index.',
    quickTable: {
      caption: 'Ekadashi Satsang Songbook Order',
      headers: ['Track', 'Bhajan / Abhang', 'Sant / Tradition', 'Raga & Taal'],
      rows: [
        ['1', 'Haripath (Abhang 1)', 'Sant Dnyaneshwar Maharaj', 'Bhairavi · Bhajani Theka'],
        ['2', 'Sundar Te Dhyan', 'Sant Tukaram Maharaj', 'Yaman / Bhimpalasi · Ektaal'],
        ['3', 'Achyutam Keshavam', 'Traditional Krishna Bhajan', 'Shivaranjani · Keherwa'],
        ['4', 'Vaishnava Jana To', 'Sant Narsinh Mehta', 'Khamaj · Dadra'],
      ],
    },
    qa: [
      {
        question: 'Which bhajans and abhangs are best for Ekadashi satsang?',
        answer:
          'Ekadashi gatherings traditionally sing Haripath Abhang 1 (Devaachiye Dwari), Sundar Te Dhyan Ubhe Vitevari, Achyutam Keshavam, and Vaishnava Jana To.',
      },
    ],
  },
  {
    slug: 'janmashtami',
    name: { hi: 'कृष्ण जन्माष्टमी', mr: 'श्रीकृष्ण जन्माष्टमी', en: 'Krishna Janmashtami Bhajans' },
    summary:
      'Group singing collection featuring Achyutam Keshavam, Shri Krishna Govind Hare Murari, Sundar Te Dhyan, and Haripath.',
    recommendedSlugs: ['achyutam-keshavam-bhajan-pdf', 'shri-krishna-govind-hare-murari-pdf', 'sundar-te-dhyan-abhang-pdf', 'haripath-abhang-pdf'],
    guideNote:
      'Celebrate midnight Janmashtami bhajan sandhya with clear chorus sheets in Hindi, Marathi, Hinglish, and English, then close with Aarti Kunj Bihari Ki on AartiPDF.in.',
    qa: [
      {
        question: 'Can I generate one Krishna Janmashtami PDF songbook for guests?',
        answer:
          'Yes. Click Bundle Songbook PDF above to combine Achyutam Keshavam, Shri Krishna Govind Hare Murari, Sundar Te Dhyan, and Haripath into an automatically indexed A4 booklet.',
      },
    ],
  },
];
