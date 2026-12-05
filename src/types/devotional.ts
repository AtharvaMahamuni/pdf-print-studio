export type DomainKey = 'aartipdf' | 'bhajanpdf' | 'mantrapdf';

export type LanguageCode = 'hi' | 'mr' | 'hinglish' | 'en';
export type SiteLocale = 'en' | 'hi' | 'mr' | 'hinglish';

export type SegmentSectionType =
  | 'shanti_mantra'
  | 'main_text'
  | 'moola_mantra'
  | 'phalashruti'
  | 'verse';

export interface GlossaryTerm {
  term: string;
  meaning: string;
  transliteration?: string;
}

export interface TextSegment {
  id: string;
  label?: string;
  sectionType?: SegmentSectionType;
  skipInIntermediateAvartans?: boolean;
  hi: string;
  mr: string;
  hinglish: string;
  en: string;
  samasaBreakdown?: string;
  bhavarth_hi?: string;
  bhavarth_mr?: string;
  glossary?: GlossaryTerm[];
}

export interface DevotionalDocument {
  id: string;
  domain: DomainKey;
  /** Primary SEO-friendly canonical slug e.g. "sri-suktam-pdf" */
  slug: string;
  aliases: string[];
  category:
    | 'aarti'
    | 'chalisa'
    | 'bhajan'
    | 'abhang'
    | 'katha'
    | 'mantra'
    | 'stotra'
    | 'sukta';
  originLanguage: 'hi' | 'mr' | 'sa';
  deitySlugs: string[];
  festivalSlugs: string[];
  dayOfWeek?: Array<
    'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday'
  >;
  titles: {
    hi: string;
    mr: string;
    hinglish: string;
    en: string;
  };
  seoTitles?: Record<SiteLocale, string>;
  seoDescriptions: Record<SiteLocale, string>;
  supportsAvartanCounter?: boolean;
  defaultAvartanTargets?: number[];
  variantSlugs?: string[];
  composer?: string;
  ragaTaal?: string;
  recitationMinutes: number;
  segments: TextSegment[];
  ritualContext: {
    whenToRecite: string;
    avartanRuleNote?: string;
    traditionalSequenceNextSlug?: string;
    pujaKitPairings?: Array<{
      domain: DomainKey;
      slug: string;
      label: string;
      url: string;
    }>;
    scienceAndMindfulnessNote: string;
    sourceNote?: string;
  };
  qa?: Array<{
    question: string;
    answer: string;
  }>;
  meta?: Record<string, string | number | boolean>;
}

export interface QaItem {
  question: string;
  answer: string;
}

export interface DeityMeta {
  slug: string;
  name: {
    hi: string;
    mr: string;
    en: string;
    hinglish?: string;
  };
  summary: string;
  recommendedDay: string;
  guideNote?: string;
  qa?: QaItem[];
}

export interface FestivalMeta {
  slug: string;
  name: {
    hi: string;
    mr: string;
    en: string;
    hinglish?: string;
  };
  summary: string;
  recommendedSlugs: string[];
  guideNote?: string;
  qa?: QaItem[];
}

export interface CrossSiteKitRef {
  slug: string;
  domain: DomainKey;
  titleEn: string;
  titleHi: string;
  titleMr: string;
  originLanguage: 'hi' | 'mr' | 'sa';
  segments: Array<Pick<TextSegment, 'id' | 'label' | 'hi' | 'mr' | 'hinglish' | 'en'>>;
}
