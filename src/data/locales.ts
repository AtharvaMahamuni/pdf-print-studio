import type { LanguageCode, SiteLocale } from '../types/devotional';

export const SITE_LOCALES: SiteLocale[] = ['en', 'hi', 'mr'];

export const LOCALE_HTML_LANG: Record<SiteLocale, string> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
};

export const LOCALE_HREFLANG: Record<SiteLocale, string> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
};

export const LOCALE_READER_DEFAULT: Record<SiteLocale, LanguageCode> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
};

export const LOCALE_SHORT_LABEL: Record<SiteLocale, string> = {
  en: 'EN',
  hi: 'हिंदी',
  mr: 'मराठी',
};

export function localePrefix(locale: SiteLocale): string {
  return locale === 'en' ? '' : `/${locale}`;
}

export function localizedPath(locale: SiteLocale, routePath: string): string {
  const clean = routePath === '/' ? '' : `/${routePath.replace(/^\/+|\/+$/g, '')}`;
  const prefix = localePrefix(locale);
  if (!prefix && !clean) return '/';
  return `${prefix}${clean}/`;
}

export const SITE_UI = {
  en: {
    navMain: 'Bhajans',
    navDeities: 'Deities',
    navFestivals: 'Satsangs',
    navBuilder: 'Songbook Builder',
    homeBadge: 'Sant Vani Abhangs · Auto-Indexed Songbook · Vector PDF',
    homeH1: 'Bhajan PDF & Marathi Abhang Songbooks',
    homeLead:
      'Read and download free A4 bhajan PDF and Marathi abhang PDF booklets: Sant Dnyaneshwar Sampurna Haripath (all 28 abhangas), Sundar Te Dhyan, and Achyutam Keshavam in Hindi, Marathi, Hinglish, and English.',
    sectionMainTitle: 'Bhajans & Marathi Abhang PDF Library',
    customBookletLink: 'Build Auto-Indexed Songbook PDF →',
    readAndPdfCta: 'Read & PDF',
    downloadPdfCta: 'Download PDF',
    deitiesHeading: 'Browse by Deity & Satsang',
    todayLabel: "Today's Satsang Songbook",
    viewSequence: 'View Songbook',
    bundlePdf: 'Bundle Songbook PDF',
    meaningToggle: '+ Meaning',
    customizePdfHeading: 'Customize & Download Songbook PDF',
    customizePdfSub:
      'Bundling 3+ Bhajans or Abhangs automatically adds a Cover Page & numbered Table of Contents.',
    homeSeoTitle: 'Bhajan PDF & Marathi Abhang PDF Songbooks | BhajanPDF',
    homeSeoDesc:
      'Print free A4 bhajan PDF and Marathi abhang PDF booklets: Sant Dnyaneshwar Sampurna Haripath (28 abhangas), Tukaram abhangs, and Krishna bhajans.',
  },
  hi: {
    navMain: 'भजन संग्रह',
    navDeities: 'देवता',
    navFestivals: 'सत्संग',
    navBuilder: 'भजन पुस्तिका',
    homeBadge: '४ भाषाएँ · स्वचालित अनुक्रमणिका · वेक्टर PDF',
    homeH1: 'भजन PDF, संपूर्ण हरिपाठ व संत अभंग संग्रह',
    homeLead:
      'संत ज्ञानेश्वर का संपूर्ण हरिपाठ (सभी २८ अभंग), तुकाराम अभंग सुंदर ते ध्यान और अच्युतम केशवम कृष्ण भजन हिंदी, मराठी, हिंग्लिश व अर्थ सहित पढ़ें और अनुक्रमणिका सहित A4 PDF बनाएँ।',
    sectionMainTitle: 'संपूर्ण हरिपाठ, अभंग व कृष्ण भजन (पाठ + PDF)',
    customBookletLink: 'सत्संग भजन पुस्तिका PDF बनाएँ →',
    readAndPdfCta: 'पाठ व PDF',
    downloadPdfCta: 'PDF डाउनलोड',
    deitiesHeading: 'देवता एवं सत्संग अनुसार चुनें',
    todayLabel: 'आज का सत्संग भजन क्रम',
    viewSequence: 'संग्रह देखें',
    bundlePdf: 'सत्संग PDF बनाएँ',
    meaningToggle: '+ भावार्थ',
    customizePdfHeading: 'भजन पुस्तिका वेक्टर PDF डाउनलोड करें',
    customizePdfSub:
      '३ या अधिक भजन चुनने पर स्वतः मुखपृष्ठ व अनुक्रमणिका (Table of Contents) जुड़ जाती है।',
    homeSeoTitle: 'भजन PDF व संपूर्ण हरिपाठ हिंदी संग्रह | BhajanPDF',
    homeSeoDesc:
      'संत ज्ञानेश्वर के २८ अभंगों का संपूर्ण हरिपाठ, सुंदर ते ध्यान अभंग और अच्युतम केशवम कृष्ण भजन की निःशुल्क A4 PDF डाउनलोड करें।',
  },
  mr: {
    navMain: 'भजन व अभंग',
    navDeities: 'देवता',
    navFestivals: 'सत्संग',
    navBuilder: 'भजन पुस्तिका',
    homeBadge: 'मराठी बाळबोध · वारकरी अभंग · वेक्टर PDF',
    homeH1: 'भजन मराठी अभंग PDF व वारकरी हरिपाठ पुस्तिका',
    homeLead:
      'ज्ञानेश्वर महाराजांचा संपूर्ण हरिपाठ (सर्व २८ अभंग), तुकाराम महाराजांचा सुंदर ते ध्यान अभंग आणि अच्युतम केशवम मराठी बाळबोध, हिंदी व अर्थासह वाचा आणि अनुक्रमणिकेसह A4 मराठी अभंग PDF डाउनलोड करा.',
    sectionMainTitle: 'हरिपाठ, मराठी अभंग व भजन (पठण + PDF)',
    customBookletLink: 'भजन मंडळ पुस्तिका PDF बनवा →',
    readAndPdfCta: 'वाचन व PDF',
    downloadPdfCta: 'PDF डाउनलोड',
    deitiesHeading: 'देवता व वारीनुसार निवडा',
    todayLabel: 'आजचा भजन व हरिपाठ संग्रह',
    viewSequence: 'संग्रह पहा',
    bundlePdf: 'पुस्तिका PDF बनवा',
    meaningToggle: '+ भावार्थ',
    customizePdfHeading: 'तुमची भजन पुस्तिका PDF डाउनलोड करा',
    customizePdfSub:
      '३+ अभंग किंवा भजने निवडल्यास मुखपृष्ठ व अनुक्रमणिका (Index) आपोआप तयार होते.',
    homeSeoTitle: 'भजन मराठी अभंग PDF व संपूर्ण हरिपाठ | BhajanPDF',
    homeSeoDesc:
      'मराठी अभंग PDF आणि वारकरी भजन पुस्तिका: संत ज्ञानेश्वरांचा संपूर्ण २८ अभंग हरिपाठ, तुकाराम अभंग व अच्युतम केशवम A4 PDF मध्ये डाउनलोड करा.',
  },
} as const;

export const INDEXABLE_LOCALES: SiteLocale[] = ['en', 'hi', 'mr'];

export function isIndexableLocale(locale: SiteLocale): boolean {
  return INDEXABLE_LOCALES.includes(locale);
}

export const SHARED_UI_LABELS: Record<
  SiteLocale,
  {
    footerTagline: string;
    footerHome: string;
    footerBuilder: string;
    footerGuides: string;
    footerAbout: string;
    footerPrivacy: string;
    nightBtn: string;
    nightAria: string;
    minutesUnit: string;
    readBtn: string;
    allGuidesBtn: string;
    guidesLinkCta: string;
    stepLabel: string;
    updatedLabel: string;
    sourceLabel: string;
    editorialLabel: string;
    quickAnswerLabel: string;
    readTextAndPdfHeading: string;
    moreGuidesHeading: string;
    avartanRuleLabel: string;
    practiceFocusLabel: string;
    stepGuidesHeading: string;
    nextInSequenceLabel: string;
    continueCta: string;
    maintainedByLabel: string;
  }
> = {
  en: {
    footerTagline: 'Free, peaceful, ad-free sacred reading & printable PDFs.',
    footerHome: 'All Bhajans',
    footerBuilder: 'Songbook Builder',
    footerGuides: 'Guides',
    footerAbout: 'About',
    footerPrivacy: 'Privacy',
    nightBtn: 'Night',
    nightAria: 'Switch to night reading mode',
    minutesUnit: 'min',
    readBtn: 'Read',
    allGuidesBtn: 'All Guides',
    guidesLinkCta: 'Satsang & Haripath Guides →',
    stepLabel: 'TRACK',
    updatedLabel: 'Updated',
    sourceLabel: 'Source:',
    editorialLabel: 'Editorial Standards',
    quickAnswerLabel: 'Quick Answer:',
    readTextAndPdfHeading: 'Read Full Text & Download Songbook PDF',
    moreGuidesHeading: 'More Guides',
    avartanRuleLabel: 'Avartan Rule:',
    practiceFocusLabel: 'Practice & Focus:',
    stepGuidesHeading: 'Step-by-Step Guides',
    nextInSequenceLabel: 'NEXT IN SEQUENCE',
    continueCta: 'Continue →',
    maintainedByLabel: 'Maintained by',
  },
  hi: {
    footerTagline: 'निःशुल्क, शांत, विज्ञापन-रहित भजन-अभंग पाठ और अनुक्रमणिका सहित PDF।',
    footerHome: 'सभी भजन',
    footerBuilder: 'भजन पुस्तिका PDF',
    footerGuides: 'सत्संग मार्गदर्शिका',
    footerAbout: 'हमारे बारे में',
    footerPrivacy: 'गोपनीयता नीति',
    nightBtn: 'रात्रि',
    nightAria: 'रात्रि पठन मोड बदलें',
    minutesUnit: 'मिनट',
    readBtn: 'पढ़ें',
    allGuidesBtn: 'सभी मार्गदर्शिकाएँ',
    guidesLinkCta: 'सत्संग व हरिपाठ गाइड →',
    stepLabel: 'क्रम',
    updatedLabel: 'अद्यतन',
    sourceLabel: 'स्रोत:',
    editorialLabel: 'संपादकीय मानक',
    quickAnswerLabel: 'संक्षिप्त उत्तर:',
    readTextAndPdfHeading: 'संपूर्ण भजन पढ़ें व पुस्तिका PDF डाउनलोड करें',
    moreGuidesHeading: 'अन्य सत्संग मार्गदर्शिकाएँ',
    avartanRuleLabel: 'पाठ नियम:',
    practiceFocusLabel: 'साधना व एकाग्रता:',
    stepGuidesHeading: 'सरल सत्संग मार्गदर्शिका',
    nextInSequenceLabel: 'अगला पारंपरिक भजन',
    continueCta: 'आगे पढ़ें →',
    maintainedByLabel: 'संकलन एवं रखरखाव:',
  },
  mr: {
    footerTagline: 'विनामूल्य, शांत, जाहिरात-विरहित हरिपाठ व भजन मंडळ PDF.',
    footerHome: 'सर्व भजने व अभंग',
    footerBuilder: 'भजन पुस्तिका PDF',
    footerGuides: 'सत्संग मार्गदर्शन',
    footerAbout: 'माहिती',
    footerPrivacy: 'गोपनीयता धोरण',
    nightBtn: 'रात्र',
    nightAria: 'रात्र वाचन मोड बदला',
    minutesUnit: 'मिनिटे',
    readBtn: 'वाचा',
    allGuidesBtn: 'सर्व मार्गदर्शक लेख',
    guidesLinkCta: 'हरिपाठ व सत्संग माहिती →',
    stepLabel: 'क्रम',
    updatedLabel: 'अद्ययावत',
    sourceLabel: 'संदर्भ:',
    editorialLabel: 'संपादकीय मानके',
    quickAnswerLabel: 'थोडक्यात उत्तर:',
    readTextAndPdfHeading: 'संपूर्ण अभंग वाचा व पुस्तिका PDF डाउनलोड करा',
    moreGuidesHeading: 'इतर भजन मार्गदर्शक लेख',
    avartanRuleLabel: 'पठण नियम:',
    practiceFocusLabel: 'पठण व एकाग्रता:',
    stepGuidesHeading: 'सविस्तर सत्संग मार्गदर्शन',
    nextInSequenceLabel: 'पुढील पारंपरिक अभंग',
    continueCta: 'पुढे पहा →',
    maintainedByLabel: 'संकलन व व्यवस्थापन:',
  },
};
