import type { LanguageCode, SiteLocale } from '../types/devotional';

export const SITE_LOCALES: SiteLocale[] = ['en', 'hi', 'mr', 'hinglish'];

export const LOCALE_HTML_LANG: Record<SiteLocale, string> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hi-Latn',
};

export const LOCALE_HREFLANG: Record<SiteLocale, string> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hi-Latn',
};

export const LOCALE_READER_DEFAULT: Record<SiteLocale, LanguageCode> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hinglish',
};

export const LOCALE_SHORT_LABEL: Record<SiteLocale, string> = {
  en: 'EN',
  hi: 'हिंदी',
  mr: 'मराठी',
  hinglish: 'Hinglish',
};

export function localePrefix(locale: SiteLocale): string {
  return locale === 'en' ? '' : `/${locale}`;
}

export function localizedPath(locale: SiteLocale, routePath: string): string {
  const clean = routePath === '/' ? '' : routePath.startsWith('/') ? routePath : `/${routePath}`;
  const prefix = localePrefix(locale);
  if (!prefix && !clean) return '/';
  return `${prefix}${clean}`;
}

export const SITE_UI = {
  en: {
    navMain: 'Bhajans',
    navDeities: 'Deities',
    navFestivals: 'Satsangs',
    navBuilder: 'Songbook Builder',
    homeBadge: 'Sant Vani Abhangs · Auto-Indexed Songbook · Vector PDF',
    homeH1: 'Sant Vani Abhangs, Bhajans & Satsang Songbooks',
    homeLead:
      'Read Sant Dnyaneshwar Haripath, Tukaram Abhangs, Achyutam Keshavam, and Vaishnava Jana To in 4 languages and export an auto-indexed A4 songbook PDF.',
    sectionMainTitle: 'Bhajans & Sant Abhangs (Lyrics + PDF)',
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
    homeSeoTitle: 'BhajanPDF.in — Haripath PDF, Sant Abhangs & Bhajan Songbooks',
    homeSeoDesc:
      'Read and download Haripath PDF, Sundar Te Dhyan Abhang, Achyutam Keshavam, and Vaishnava Jana To in Hindi, Marathi, Hinglish, and English.',
  },
  hi: {
    navMain: 'भजन संग्रह',
    navDeities: 'देवता',
    navFestivals: 'सत्संग',
    navBuilder: 'भजन पुस्तिका',
    homeBadge: '४ भाषाएँ · स्वचालित अनुक्रमणिका · वेक्टर PDF',
    homeH1: 'संत वाणी अभंग, भजन एवं सत्संग गीत-पुस्तिका PDF',
    homeLead:
      'संत ज्ञानेश्वर हरिपाठ, तुकाराम अभंग, अच्युतम केशवम और वैष्णव जन तो हिंदी, मराठी, हिंग्लिश व अर्थ सहित पढ़ें और अनुक्रमणिका सहित A4 PDF बनाएँ।',
    sectionMainTitle: 'भजन एवं संत अभंग (पाठ + PDF)',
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
    homeSeoTitle: 'BhajanPDF.in — हरिपाठ PDF, कृष्ण भजन व संत वाणी संग्रह हिंदी में',
    homeSeoDesc:
      'हरिपाठ, अच्युतम केशवम, वैष्णव जन तो और संत तुकाराम अभंग हिंदी व मराठी PDF डाउनलोड करें।',
  },
  mr: {
    navMain: 'भजन व अभंग',
    navDeities: 'देवता',
    navFestivals: 'सत्संग',
    navBuilder: 'भजन पुस्तिका',
    homeBadge: 'मराठी बाळबोध · वारकरी अभंग · वेक्टर PDF',
    homeH1: 'संत वाणी अभंग, हरिपाठ व भजन मंडळ PDF पुस्तिका',
    homeLead:
      'संत ज्ञानेश्वर महाराजांचा हरिपाठ, तुकोबांचे अभंग व भजने मराठी बाळबोध, हिंदी, हिंग्लिश व अर्थासह वाचा आणि अनुक्रमणिकेसह A4 PDF बनवा.',
    sectionMainTitle: 'हरिपाठ, अभंग व भजने (पठण + PDF)',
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
    homeSeoTitle: 'BhajanPDF.in — श्री हरिपाठ मराठी PDF, तुकाराम अभंग व भजन पुस्तिका',
    homeSeoDesc:
      'संत ज्ञानेश्वर हरिपाठ मराठी PDF, सुंदर ते ध्यान अभंग, अच्युतम केशवम व भजन मंडळ पुस्तिका डाउनलोड करा.',
  },
  hinglish: {
    navMain: 'Bhajans',
    navDeities: 'Deities',
    navFestivals: 'Satsangs',
    navBuilder: 'Songbook PDF',
    homeBadge: '4 Languages · Auto Cover + Index · Free PDF',
    homeH1: 'Hindi Bhajans, Haripath Abhang & Satsang PDF Songbook',
    homeLead:
      'Padhiye Haripath, Sundar Te Dhyan, Achyutam Keshavam aur Vaishnava Jana To Hinglish, Hindi aur Marathi mein — auto-indexed Satsang PDF download karein.',
    sectionMainTitle: 'Prasiddh Bhajans & Abhangs (Lyrics + PDF)',
    customBookletLink: 'Auto-Indexed Satsang PDF Banayein →',
    readAndPdfCta: 'Padhein & PDF',
    downloadPdfCta: 'PDF Download',
    deitiesHeading: 'Bhagwan aur Satsang ke Anusar Chunein',
    todayLabel: 'Aaj ka Satsang Songbook',
    viewSequence: 'Songbook Dekhein',
    bundlePdf: 'Songbook PDF Banayein',
    meaningToggle: '+ Arth (Meaning)',
    customizePdfHeading: 'Custom Satsang Songbook PDF Download Karein',
    customizePdfSub:
      '3 ya zyada bhajans select karne par Cover Page aur Table of Contents automatic jud jata hai.',
    homeSeoTitle: 'BhajanPDF.in — Achyutam Keshavam PDF, Haripath & Bhajan Lyrics in Hinglish',
    homeSeoDesc:
      'Haripath PDF, Achyutam Keshavam Krishna Damodaram lyrics, Sundar Te Dhyan aur Vaishnava Jana To Hinglish & Hindi PDF download karein.',
  },
} as const;
