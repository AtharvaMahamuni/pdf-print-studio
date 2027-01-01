import type { FestivalMeta } from '../types/devotional';

export const FESTIVALS: FestivalMeta[] = [
  {
    slug: 'ekadashi',
    name: { hi: 'एकादशी भजन संग्रह', mr: 'एकादशी वारी अभंग', en: 'Ekadashi & Warkari Satsang Songbook' },
    summary:
      'Print an auto-indexed Bhajan Mandal booklet combining Sampurna Haripath (28 Abhangas), Sundar Te Dhyan, and Achyutam Keshavam.',
    summaryByLocale: {
      hi: 'संपूर्ण हरिपाठ (२८ अभंग), सुंदर ते ध्यान और अच्युतम केशवम को मिलाकर स्वचालित अनुक्रमणिका वाली भजन मंडळ पुस्तिका PDF बनाएँ।',
      mr: 'संपूर्ण हरिपाठ (२८ अभंग), सुंदर ते ध्यान व अच्युतम केशवम एकत्र करून अनुक्रमणिकेसह भजन मंडळ पुस्तिका PDF डाउनलोड करा.',
    },
    recommendedSlugs: ['haripath-abhang-pdf', 'sundar-te-dhyan-abhang-pdf', 'achyutam-keshavam-bhajan-pdf'],
    guideNote:
      'Whether observing Ashadhi, Kartiki, Nirjala, or Dev Uthani Ekadashi, bundling these three texts produces a complete satsang PDF booklet with Cover Page and Index.',
    guideNoteByLocale: {
      hi: 'आषाढी, कार्तिकी, निर्जला या देवउठनी एकादशी पर इन तीनों भजन-अभंगों को चुनने से मुख्य पृष्ठ और अनुक्रमणिका सहित पूर्ण सत्संग PDF तैयार होती है।',
      mr: 'आषाढी, कार्तिकी, निर्जला किंवा प्रबोधिनी एकादशीसाठी ही तिन्ही भजने व अभंग एकत्र निवडल्यास मुखपृष्ठ व पान क्रमांकांसह संपूर्ण सत्संग PDF मिळते.',
    },
    quickTable: {
      caption: 'Ekadashi Satsang Songbook Order',
      headers: ['Track', 'Bhajan / Abhang', 'Sant / Tradition', 'Raga & Taal'],
      rows: [
        ['1', 'Sampurna Haripath (28 Abhangas)', 'Sant Dnyaneshwar Maharaj', 'Bhairavi · Bhajani Theka'],
        ['2', 'Sundar Te Dhyan', 'Sant Tukaram Maharaj', 'Yaman / Bhimpalasi · Ektaal'],
        ['3', 'Achyutam Keshavam', 'Traditional Krishna Bhajan', 'Shivaranjani · Keherwa'],
      ],
    },
    quickTableByLocale: {
      hi: {
        caption: 'एकादशी सत्संग भजन पुस्तिका क्रम',
        headers: ['क्रम', 'भजन / अभंग', 'संत / परंपरा', 'राग एवं ताल'],
        rows: [
          ['१', 'संपूर्ण हरिपाठ (२८ अभंग)', 'संत ज्ञानेश्वर महाराज', 'भैरवी · भजनी ठेका'],
          ['२', 'सुंदर ते ध्यान', 'संत तुकाराम महाराज', 'यमन / भीमपलासी · एकताल'],
          ['३', 'अच्युतम केशवम', 'पारंपरिक कृष्ण भजन', 'शिवरंजनी · कहरवा'],
        ],
      },
      mr: {
        caption: 'एकादशी सत्संग भजन पुस्तिका क्रम',
        headers: ['क्रम', 'अभंग / भजन', 'संत / परंपरा', 'राग व ताल'],
        rows: [
          ['१', 'संपूर्ण हरिपाठ (२८ अभंग)', 'संत ज्ञानेश्वर महाराज', 'भैरवी · भजनी ठेका'],
          ['२', 'सुंदर ते ध्यान', 'संत तुकाराम महाराज', 'यमन / भीमपलासी · एकताल'],
          ['३', 'अच्युतम केशवम', 'पारंपरिक कृष्ण भजन', 'शिवरंजनी · कहरवा'],
        ],
      },
    },
    qa: [
      {
        question: 'Which bhajans and abhangs are best for Ekadashi satsang?',
        answer:
          'Ekadashi gatherings traditionally sing Sant Dnyaneshwar Sampurna Haripath (28 Abhangas), Sundar Te Dhyan Ubhe Vitevari, and Achyutam Keshavam.',
      },
    ],
  },
  {
    slug: 'janmashtami',
    name: { hi: 'कृष्ण जन्माष्टमी', mr: 'श्रीकृष्ण जन्माष्टमी', en: 'Krishna Janmashtami Bhajans' },
    summary:
      'Group singing collection featuring Achyutam Keshavam, Sundar Te Dhyan, and Sampurna Haripath.',
    summaryByLocale: {
      hi: 'श्रीकृष्ण जन्माष्टमी संध्या हेतु अच्युतम केशवम, सुंदर ते ध्यान और संपूर्ण हरिपाठ का सामूहिक गायन संग्रह।',
      mr: 'गोकुळाष्टमी भजन संध्येसाठी अच्युतम केशवम, सुंदर ते ध्यान व संपूर्ण हरिपाठ संग्रह.',
    },
    recommendedSlugs: ['achyutam-keshavam-bhajan-pdf', 'sundar-te-dhyan-abhang-pdf', 'haripath-abhang-pdf'],
    guideNote:
      'Celebrate midnight Janmashtami bhajan sandhya with clear chorus sheets in Hindi, Marathi, Hinglish, and English.',
    guideNoteByLocale: {
      hi: 'जन्माष्टमी की मध्यरात्रि भजन संध्या के लिए स्पष्ट बड़े अक्षरों में गीत-पुस्तिका PDF डाउनलोड करें।',
      mr: 'जन्माष्टमीच्या रात्री भजन संध्येसाठी सुबक मराठी व हिंदी गीत-पुस्तिका PDF डाउनलोड करा.',
    },
    qa: [
      {
        question: 'Can I generate one Krishna Janmashtami PDF songbook for guests?',
        answer:
          'Yes. Combine Achyutam Keshavam, Sundar Te Dhyan, and Sampurna Haripath into an automatically indexed A4 booklet.',
      },
    ],
  },
];
