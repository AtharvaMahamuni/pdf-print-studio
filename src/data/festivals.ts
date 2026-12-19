import type { FestivalMeta } from '../types/devotional';

export const FESTIVALS: FestivalMeta[] = [
  {
    slug: 'ekadashi',
    name: { hi: 'एकादशी भजन संग्रह', mr: 'एकादशी वारी अभंग', en: 'Ekadashi & Warkari Satsang Songbook' },
    summary:
      'Print an auto-indexed Bhajan Mandal booklet combining Haripath, Sundar Te Dhyan, Achyutam Keshavam, and Vaishnava Jana To.',
    summaryByLocale: {
      hi: 'हरिपाठ, सुंदर ते ध्यान, अच्युतम केशवम और वैष्णव जन तो को मिलाकर स्वचालित अनुक्रमणिका वाली भजन मंडळ पुस्तिका PDF बनाएँ।',
      mr: 'हरिपाठ, सुंदर ते ध्यान, अच्युतम केशवम व वैष्णव जन तो एकत्र करून अनुक्रमणिकेसह भजन मंडळ पुस्तिका PDF डाउनलोड करा.',
    },
    recommendedSlugs: ['haripath-abhang-pdf', 'sundar-te-dhyan-abhang-pdf', 'achyutam-keshavam-bhajan-pdf', 'vaishnava-jana-to-bhajan-pdf'],
    guideNote:
      'Whether observing Ashadhi, Kartiki, Nirjala, or Dev Uthani Ekadashi, bundling these four hymns produces a complete satsang PDF booklet with Cover Page and Index.',
    guideNoteByLocale: {
      hi: 'आषाढी, कार्तिकी, निर्जला या देवउठनी एकादशी पर इन चारों भजनों को चुनने से मुख्य पृष्ठ और अनुक्रमणिका सहित पूर्ण सत्संग PDF तैयार होती है।',
      mr: 'आषाढी, कार्तिकी, निर्जला किंवा प्रबोधिनी एकादशीसाठी ही चारही भजने एकत्र निवडल्यास मुखपृष्ठ व पान क्रमांकांसह संपूर्ण सत्संग PDF मिळते.',
    },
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
    quickTableByLocale: {
      hi: {
        caption: 'एकादशी सत्संग भजन पुस्तिका क्रम',
        headers: ['क्रम', 'भजन / अभंग', 'संत / परंपरा', 'राग एवं ताल'],
        rows: [
          ['१', 'हरिपाठ (अभंग १)', 'संत ज्ञानेश्वर महाराज', 'भैरवी · भजनी ठेका'],
          ['२', 'सुंदर ते ध्यान', 'संत तुकाराम महाराज', 'यमन / भीमपलासी · एकताल'],
          ['३', 'अच्युतम केशवम', 'पारंपरिक कृष्ण भजन', 'शिवरंजनी · कहरवा'],
          ['४', 'वैष्णव जन तो', 'संत नरसिंह मेहता', 'खमाज · दादरा'],
        ],
      },
      mr: {
        caption: 'एकादशी सत्संग भजन पुस्तिका क्रम',
        headers: ['क्रम', 'अभंग / भजन', 'संत / परंपरा', 'राग व ताल'],
        rows: [
          ['१', 'हरिपाठ (अभंग १)', 'संत ज्ञानेश्वर महाराज', 'भैरवी · भजनी ठेका'],
          ['२', 'सुंदर ते ध्यान', 'संत तुकाराम महाराज', 'यमन / भीमपलासी · एकताल'],
          ['३', 'अच्युतम केशवम', 'पारंपरिक कृष्ण भजन', 'शिवरंजनी · कहरवा'],
          ['४', 'वैष्णव जन तो', 'संत नरसिंह मेहता', 'खमाज · दादरा'],
        ],
      },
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
    summaryByLocale: {
      hi: 'श्रीकृष्ण जन्माष्टमी संध्या हेतु अच्युतम केशवम, श्री कृष्ण गोविंद हरे मुरारी, सुंदर ते ध्यान और हरिपाठ का सामूहिक गायन संग्रह।',
      mr: 'गोकुळाष्टमी भजन संध्येसाठी अच्युतम केशवम, श्रीकृष्ण गोविंद हरे मुरारी, सुंदर ते ध्यान व हरिपाठ संग्रह.',
    },
    recommendedSlugs: ['achyutam-keshavam-bhajan-pdf', 'shri-krishna-govind-hare-murari-pdf', 'sundar-te-dhyan-abhang-pdf', 'haripath-abhang-pdf'],
    guideNote:
      'Celebrate midnight Janmashtami bhajan sandhya with clear chorus sheets in Hindi, Marathi, Hinglish, and English, then close with Aarti Kunj Bihari Ki on AartiPDF.in.',
    guideNoteByLocale: {
      hi: 'जन्माष्टमी की मध्यरात्रि भजन संध्या के लिए स्पष्ट बड़े अक्षरों में गीत-पुस्तिका डाउनलोड करें और अंत में AartiPDF.in पर आरती कुंजबिहारी की गाएँ।',
      mr: 'जन्माष्टमीच्या रात्री भजन संध्येसाठी सुबक मराठी व हिंदी गीत-पुस्तिका PDF डाउनलोड करून शेवटी आरती कुंजबिहारी की म्हणावी.',
    },
    qa: [
      {
        question: 'Can I generate one Krishna Janmashtami PDF songbook for guests?',
        answer:
          'Yes. Click Bundle Songbook PDF above to combine Achyutam Keshavam, Shri Krishna Govind Hare Murari, Sundar Te Dhyan, and Haripath into an automatically indexed A4 booklet.',
      },
    ],
  },
];
