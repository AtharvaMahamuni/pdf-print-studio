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
    mr: 'श्री हरिपाठ (अभंग १: देवाचिये द्वारीं)',
    hinglish: 'Shri Haripath (Abhang 1: Sant Dnyaneshwar)',
    en: 'Haripath Abhang PDF: Sant Dnyaneshwar',
  },
  seoTitles: {
    en: 'Haripath Abhang PDF: Marathi, Hindi, Meaning & Ekadashi Print | BhajanPDF',
    hi: 'श्री हरिपाठ PDF: संत ज्ञानेश्वर अभंग व हिंदी भावार्थ | BhajanPDF',
    mr: 'संत ज्ञानेश्वर श्री हरिपाठ मराठी PDF: अभंग १ व संपूर्ण अर्थ | BhajanPDF',
    hinglish: 'Haripath PDF in Marathi & Hinglish: Devaachiye Dwari | BhajanPDF',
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
      en: 'Whoever stands even for a brief moment at the threshold of the Divine attains all four forms of spiritual liberation. Chant "Hari" with your tongue: who can measure the merit of that remembrance? Even while living amidst household duties, keep the tongue swift in remembrance, just as the Vedas proclaim and Lord Krishna graced the Pandavas.',
      bhavarth_hi:
        'संत ज्ञानेश्वर महाराज कहते हैं कि ईश्वर के द्वार पर क्षण भर भी श्रद्धा से खड़े होने पर चारों मुक्तियाँ सहज प्राप्त होती हैं; गृहस्थ जीवन में रहते हुए भी मुख से सदैव हरि-नाम का स्मरण करना चाहिए।',
      bhavarth_mr:
        'संत ज्ञानेश्वर महाराज म्हणतात की परमात्म्याच्या दारी क्षणभर जरी श्रद्धेने उभे राहिले तरी चारी मुक्ती साधतात; संसारात राहूनही वाचेने अखंड हरिनाम घ्यावे.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Recited daily during evening Warkari Bhajan Mandal gatherings and on Ekadashi.',
    whenToReciteByLocale: {
      hi: 'दैनिक संध्या वारकरी भजन मंडळ एवं एकादशी के दिन पाठ किया जाता है।',
      mr: 'दररोज सायंकाळी वारकरी भजन मंडळात व एकादशीला पठण केले जाते.',
    },
    traditionalSequenceNextSlug: 'sundar-te-dhyan-abhang-pdf',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'sukhkarta-dukhharta-ganpati-aarti-pdf',
        label: 'Pair with Sukhkarta Dukhharta on AartiPDF',
        labelByLocale: {
          hi: 'सुखकर्ता दुःखहर्ता (AartiPDF) जोड़ें',
          mr: 'सुखकर्ता दुःखहर्ता (AartiPDF) जोडा',
        },
        url: 'https://aartipdf.in/',
      },
      {
        domain: 'mantrapdf',
        slug: 'gayatri-mantra-pdf',
        label: 'Pair with Gayatri Mantra on MantraPDF',
        labelByLocale: {
          hi: 'गायत्री मंत्र (MantraPDF) जोड़ें',
          mr: 'गायत्री मंत्र (MantraPDF) जोडा',
        },
        url: 'https://mantrapdf.in/',
      },
    ],
    scienceAndMindfulnessNote:
      'Repetitive collective chanting of "Hari mukhe mhana" in Bhajani taal paces breath and strengthens community belonging.',
    scienceAndMindfulnessNoteByLocale: {
      hi: 'भजनी ताल में "हरि मुखे म्हणा" का सामूहिक जप श्वास की लय को संतुलित करता है और सामुदायिक एकता बढ़ाता है।',
      mr: 'भजनी ठेक्यावर "हरी मुखे म्हणा" च्या सामूहिक गजरामुळे मन एकाग्र होते आणि सत्संगाचा आनंद मिळतो.',
    },
    sourceNote: 'Sant Dnyaneshwar Maharaj Haripath (Warkari Sampradaya).',
    sourceNoteByLocale: {
      hi: 'संत ज्ञानेश्वर महाराज रचित हरिपाठ (वारकरी संप्रदाय)।',
      mr: 'संत ज्ञानेश्वर महाराज हरिपाठ (वारकरी संप्रदाय).',
    },
  },
  qa: [
    {
      question: 'Who wrote Haripath and how many Abhangas are in Sampurna Haripath?',
      answer:
        'Haripath was composed in Marathi by 13th-century saint Sant Dnyaneshwar Maharaj. The complete Sampurna Haripath comprises 28 Abhangas centered on mindful remembrance of Hari; this page presents the well-known opening Abhang 1 (Devaachiye Dwari).',
    },
    {
      question: 'What does Devaachiye Dwari mean in simple words?',
      answer:
        'Abhang 1 teaches that standing sincerely at the Divine threshold even for a moment fulfills the aim of spiritual life, and reminds householders to keep the name "Hari" active on the tongue amidst everyday responsibilities.',
    },
    {
      question: 'When is Haripath recited in Maharashtra and Ekadashi satsangs?',
      answer:
        'In the Warkari tradition, Haripath is sung daily during evening bhajans and especially on Ekadashi, Ashadhi Wari, Kartiki Ekadashi, and Thursday satsangs.',
    },
    {
      question: 'Can I bundle Haripath with Sant Tukaram Abhangs into one songbook PDF?',
      answer:
        'Yes. Open the Songbook PDF Customizer below to combine Haripath Abhang 1 with Sundar Te Dhyan, Achyutam Keshavam, and Vaishnava Jana To into an automatically indexed A4 PDF booklet.',
    },
  ],
  qaByLocale: {
    hi: [
      {
        question: 'हरिपाठ किसने लिखा और संपूर्ण हरिपाठ में कितने अभंग हैं?',
        answer:
          'श्री हरिपाठ की रचना १३वीं शताब्दी के संत ज्ञानेश्वर महाराज ने की थी। संपूर्ण हरिपाठ में २८ मराठी अभंग हैं, और यहाँ प्रथम अभंग "देवाचिये द्वारीं" अर्थ सहित उपलब्ध है।',
      },
      {
        question: 'हरिपाठ का पाठ कब करना चाहिए?',
        answer:
          'वारकरी परंपरा में प्रतिदिन संध्या समय और विशेष रूप से आषाढ़ी, कार्तिकी व हर एकादशी पर हरिपाठ गाया जाता है।',
      },
    ],
    mr: [
      {
        question: 'संपूर्ण हरिपाठात किती अभंग आहेत आणि तो कोणी रचला?',
        answer:
          'संत ज्ञानेश्वर महाराजांनी रचलेल्या संपूर्ण हरिपाठात २८ अभंग आहेत. येथे पहिला प्रमुख अभंग "देवाचिये द्वारीं" मराठी व भावारथासह दिला आहे.',
      },
      {
        question: 'देवाचिये द्वारीं या पहिल्या अभंगाचा मुख्य संदेश काय?',
        answer:
          'संसारात राहूनही वाचेने अखंड हरिनाम घेतल्यास चारी मुक्ती सहज साधतात, हा संत ज्ञानेश्वर महाराजांचा या अभंगातील उपदेश आहे.',
      },
    ],
    hinglish: [
      {
        question: 'Haripath kisne likha aur ismein kitne Abhang hain?',
        answer:
          'Haripath Sant Dnyaneshwar Maharaj ne likha hai aur Sampurna Haripath mein 28 Abhang hain. Yeh sheet pehla abhang "Devaachiye Dwari" meaning ke saath deti hai.',
      },
    ],
  },
};
