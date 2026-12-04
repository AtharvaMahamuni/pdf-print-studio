import type { DevotionalDocument } from '../../types/devotional';

export const haripath: DevotionalDocument = {
  id: 'bhajan-haripath',
  domain: 'bhajanpdf',
  slug: 'haripath-abhang-pdf',
  aliases: ['haripath pdf', 'dnyaneshwar haripath', 'devaachiye dwari'],
  category: 'abhang',
  originLanguage: 'mr',
  deitySlugs: ['vitthal', 'vishnu'],
  festivalSlugs: ['ekadashi', 'janmashtami'],
  dayOfWeek: ['thursday', 'saturday'],
  composer: 'Sant Dnyaneshwar Maharaj',
  ragaTaal: 'Bhairavi · Bhajani Theka',
  recitationMinutes: 4,
  titles: {
    hi: 'श्री हरिपाठ (अभंग १)',
    mr: 'श्री हरिपाठ (अभंग १ — देवाचिये द्वारीं)',
    hinglish: 'Shri Haripath (Abhang 1 — Sant Dnyaneshwar)',
    en: 'Haripath Abhang PDF — Sant Dnyaneshwar',
  },
  seoTitles: {
    en: 'Haripath Abhang PDF — Marathi, Hindi & Meaning | BhajanPDF',
    hi: 'श्री हरिपाठ PDF (संत ज्ञानेश्वर अभंग व हिंदी भावार्थ) | BhajanPDF',
    mr: 'संत ज्ञानेश्वर श्री हरिपाठ मराठी PDF (अभंग १ व अर्थ) | BhajanPDF',
    hinglish: 'Haripath PDF in Marathi & Hinglish — Devaachiye Dwari | BhajanPDF',
  },
  seoDescriptions: {
    en: 'Read and download Sant Dnyaneshwar Haripath PDF in Marathi Balbodh, Hindi, Hinglish, and English with Bhavarth and Raga/Taal notes.',
    hi: 'संत ज्ञानेश्वर महाराज रचित श्री हरिपाठ (देवाचिये द्वारीं) हिंदी व मराठी अर्थ सहित पढ़ें एवं A4 PDF डाउनलोड करें।',
    mr: 'संत ज्ञानेश्वर महाराजांचा पावन श्री हरिपाठ (अभंग १) मराठी बाळबोध PDF, अर्थ व राग-तालासह डाउनलोड करा.',
    hinglish: 'Haripath PDF (Devaachiye Dwari) Marathi, Hindi aur Hinglish mein arth ke saath free download karein.',
  },
  segments: [
    {
      id: 'hp-1',
      label: 'Abhang 1 · Verses 1–4',
      hi: 'देवाचिये द्वारीं उभा क्षणभरी । तेणें मुक्ति चारी साधियेल्या ॥ १ ॥\nहरि मुखें म्हणा हरि मुखें म्हणा । पुण्याची गणना कोण करीं ॥ २ ॥\nअसोनि संसारीं जिव्हे वेगु करीं । वेदशास्त्र उभारी बाह्या सदा ॥ ३ ॥\nज्ञानदेव म्हणे व्यासाचिया खुणा । द्वारकेचे राणे पांडवांघरीं ॥ ४ ॥',
      mr: 'देवाचिये द्वारीं उभा क्षणभरी । तेणें मुक्ति चारी साधियेल्या ॥ १ ॥\nहरि मुखें म्हणा हरि मुखें म्हणा । पुण्याची गणना कोण करीं ॥ २ ॥\nअसोनि संसारीं जिव्हे वेगु करीं । वेदशास्त्र उभारी बाह्या सदा ॥ ३ ॥\nज्ञानदेव म्हणे व्यासाचिया खुणा । द्वारकेचे राणे पांडवांघरीं ॥ ४ ॥',
      hinglish:
        'Devachiye dvari ubha kshanabhari, tene mukti chari sadhiyelya. (1)\nHari mukhe mhana Hari mukhe mhana, punyachi ganana kon kari. (2)\nAsoni sansari jivhe vegu kari, vedashastra ubhari bahya sada. (3)\nDnyanadev mhane Vyasachiya khuna, Dvarakeche rane Pandavanghari. (4)',
      en: 'Whoever stands even for a brief moment at the threshold of the Divine attains all four forms of spiritual liberation. Chant "Hari" with your tongue—who can measure the merit of that remembrance? Even while living amidst household duties, keep the tongue swift in remembrance, just as the Vedas proclaim and Lord Krishna graced the Pandavas.',
      bhavarth_hi:
        'संत ज्ञानेश्वर महाराज कहते हैं कि ईश्वर के द्वार पर क्षण भर भी श्रद्धा से खड़े होने पर चारों मुक्तियाँ सहज प्राप्त होती हैं; गृहस्थ जीवन में रहते हुए भी मुख से सदैव हरि-नाम का स्मरण करना चाहिए।',
      bhavarth_mr:
        'संत ज्ञानेश्वर महाराज म्हणतात की परमात्म्याच्या दारी क्षणभर जरी श्रद्धेने उभे राहिले तरी चारी मुक्ती साधतात; संसारात राहूनही वाचेने अखंड हरिनाम घ्यावे.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Recited daily during evening Warkari Bhajan Mandal gatherings and on Ekadashi.',
    traditionalSequenceNextSlug: 'sundar-te-dhyan-abhang-pdf',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'sukhkarta-dukhharta-ganpati-aarti-pdf',
        label: 'Pair with Sukhkarta Dukhharta on AartiPDF',
        url: 'https://atharvamahamuni.github.io/pdf-booklet-maker/sukhkarta-dukhharta-ganpati-aarti-pdf/',
      },
      {
        domain: 'mantrapdf',
        slug: 'gayatri-mantra-pdf',
        label: 'Pair with Gayatri Mantra on MantraPDF',
        url: 'https://atharvamahamuni.github.io/pdf-generator/gayatri-mantra-pdf/',
      },
    ],
    scienceAndMindfulnessNote:
      'Repetitive collective chanting of "Hari mukhe mhana" in Bhajani taal induces calm parasympathetic rhythm and community cohesion.',
    sourceNote: 'Sant Dnyaneshwar Maharaj Haripath (Warkari Sampradaya).',
  },
};
