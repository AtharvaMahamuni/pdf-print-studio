import type { DeityMeta } from '../types/devotional';

export const DEITIES: DeityMeta[] = [
  {
    slug: 'vitthal',
    name: { hi: 'श्री विठ्ठल', mr: 'श्री विठ्ठल पांडुरंग', en: 'Lord Vitthal (Panduranga)' },
    summary:
      'Warkari Abhangs including Sant Dnyaneshwar’s Haripath and Sant Tukaram’s Sundar Te Dhyan in authentic Marathi Balbodh.',
    summaryByLocale: {
      hi: 'वारकरी परंपरा के पावन अभंग: संत ज्ञानेश्वर महाराज रचित हरिपाठ एवं संत तुकाराम महाराज का सुंदर ते ध्यान मराठी बाळबोध व हिंदी अर्थ सहित।',
      mr: 'संत ज्ञानेश्वर महाराजांचा श्री हरिपाठ आणि संत तुकाराम महाराजांचा सुंदर ते ध्यान अभंग शुद्ध मराठी बाळबोध PDF सह.',
    },
    recommendedDay: 'Ekadashi & Ashadhi',
    recommendedDayByLocale: {
      hi: 'एकादशी एवं आषाढी-कार्तिकी वारी',
      mr: 'एकादशी आणि आषाढी-कार्तिकी वारी',
    },
    guideNote:
      'Lord Vitthal (Panduranga) worship in the Warkari tradition centers on collective singing of Sant Dnyaneshwar’s Haripath and Sant Tukaram’s Pandharpur abhangs.',
    guideNoteByLocale: {
      hi: 'वारकरी संप्रदाय में श्री विठ्ठल उपासना के अंतर्गत संत ज्ञानेश्वर हरिपाठ और संत तुकाराम के पंढरपुर अभंगों का सामूहिक गायन किया जाता है।',
      mr: 'वारकरी संप्रदायात विठ्ठल भक्तीमध्ये संत ज्ञानेश्वरांचा हरिपाठ व संत तुकारामांचे अभंग एकत्र म्हटले जातात.',
    },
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
    summaryByLocale: {
      hi: 'संध्या सत्संग और पारिवारिक भजन मंडळ पुस्तिकाओं हेतु अच्युतम केशवम तथा श्री कृष्ण गोविंद हरे मुरारी जैसे पावन कृष्ण भजन।',
      mr: 'सायंकाळच्या सत्संगासाठी आणि भजन मंडळ पुस्तिकेसाठी अच्युतम केशवम व श्रीकृष्ण गोविंद हरे मुरारी भजने मराठी PDF सह.',
    },
    recommendedDay: 'Wednesday & Janmashtami',
    recommendedDayByLocale: {
      hi: 'बुधवार एवं जन्माष्टमी',
      mr: 'बुधवार आणि गोकुळाष्टमी',
    },
    guideNote:
      'Combine melodic Krishna chorus bhajans like Achyutam Keshavam with Pandharpur Abhangs to print an indexed satsang booklet for families and children.',
    guideNoteByLocale: {
      hi: 'अच्युतम केशवम जैसे मधुर कृष्ण भजनों के साथ पंढरपुर अभंगों को जोड़कर परिवार व बच्चों के लिए अनुक्रमणिका सहित भजन पुस्तिका प्रिंट करें।',
      mr: 'अच्युतम केशवमसारख्या मधुर भजनांसोबत पंढरपूर अभंग जोडून कुटुंबासाठी अनुक्रमणिकेसह भजन पुस्तिका तयार करा.',
    },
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
    summaryByLocale: {
      hi: 'एकादशी व गुरुवार भजन हेतु संत ज्ञानेश्वर हरिपाठ एवं संत नरसिंह मेहता रचित वैष्णव जन तो भावार्थ सहित।',
      mr: 'एकादशी व गुरुवारच्या पठणासाठी हरिपाठ, वैष्णव जन तो आणि संत रचना भावार्थासह.',
    },
    recommendedDay: 'Ekadashi & Thursday',
    recommendedDayByLocale: {
      hi: 'एकादशी एवं गुरुवार',
      mr: 'एकादशी आणि गुरुवार',
    },
    guideNote:
      'Thursdays and Ekadashi fasts center on remembering Lord Hari through Sant Dnyaneshwar’s Haripath and Sant Narsinh Mehta’s timeless bhajan Vaishnava Jana To.',
    guideNoteByLocale: {
      hi: 'गुरुवार व एकादशी पर संत ज्ञानेश्वर के हरिपाठ और संत नरसिंह मेहता के वैष्णव जन तो के माध्यम से श्री हरि का स्मरण किया जाता है।',
      mr: 'गुरुवारी आणि एकादशीला संत ज्ञानेश्वरांचा हरिपाठ व संत नरसिंह मेहतांचे वैष्णव जन तो हे भजन गायले जाते.',
    },
    qa: [
      {
        question: 'Why does bundling 3+ Hari bhajans add an automatic Table of Contents?',
        answer:
          'Satsang leaders distributing printed PDF booklets to a bhajan mandal need fast page lookup, so selecting three or more texts automatically adds a numbered Cover Page and Index.',
      },
    ],
  },
];
