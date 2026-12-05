import type { DeityMeta } from '../types/devotional';

export const DEITIES: DeityMeta[] = [
  {
    slug: 'vitthal',
    name: { hi: 'श्री विठ्ठल', mr: 'श्री विठ्ठल पांडुरंग', en: 'Lord Vitthal (Panduranga)' },
    summary:
      'Warkari Abhangs including Sant Dnyaneshwar’s Haripath and Sant Tukaram’s Sundar Te Dhyan in authentic Marathi Balbodh.',
    recommendedDay: 'Ekadashi & Ashadhi',
    guideNote:
      'Lord Vitthal (Panduranga) worship in the Warkari tradition centers on collective singing of Sant Dnyaneshwar’s Haripath and Sant Tukaram’s Pandharpur abhangs.',
    qa: [
      {
        question: 'Which Abhangs are essential for Ekadashi Vitthal bhajans?',
        answer:
          'Warkari gatherings open with Sant Dnyaneshwar’s Haripath (starting with Devaachiye Dwari) and Sant Tukaram’s Sundar Te Dhyan Ubhe Vitevari.',
      },
    ],
  },
  {
    slug: 'krishna',
    name: { hi: 'श्री कृष्ण', mr: 'श्री कृष्ण', en: 'Lord Krishna' },
    summary:
      'Timeless Krishna & Rama bhajans such as Achyutam Keshavam for evening satsangs and printable bhajan mandal booklets.',
    recommendedDay: 'Wednesday & Janmashtami',
    guideNote:
      'Combine melodic Krishna chorus bhajans like Achyutam Keshavam with Pandharpur Abhangs to print an indexed satsang booklet for families and children.',
    qa: [
      {
        question: 'Can children and beginners read Krishna bhajans in Hinglish?',
        answer:
          'Yes. Switch any bhajan page or PDF booklet to Hinglish (Latin script) or Dual-Language mode so both elders reading Devanagari and younger members reading Romanized text can sing together.',
      },
    ],
  },
  {
    slug: 'vishnu',
    name: { hi: 'श्री हरि / विष्णु', mr: 'श्री हरी विष्णू', en: 'Lord Vishnu & Hari' },
    summary:
      'Haripath, Vaishnava Jana To, and Ekadashi devotional hymns formatted with Sant/Composer notes and Bhavarth.',
    recommendedDay: 'Ekadashi & Thursday',
    guideNote:
      'Thursdays and Ekadashi fasts center on remembering Lord Hari through Sant Dnyaneshwar’s Haripath and Sant Narsinh Mehta’s timeless bhajan Vaishnava Jana To.',
    qa: [
      {
        question: 'Why does bundling 3+ Hari bhajans add an automatic Table of Contents?',
        answer:
          'Satsang leaders distributing printed PDF booklets to a bhajan mandal need fast page lookup, so selecting three or more texts automatically adds a numbered Cover Page and Index.',
      },
    ],
  },
];
