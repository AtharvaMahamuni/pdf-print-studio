export type DomainKey = 'aartipdf' | 'bhajanpdf' | 'mantrapdf';

export type LanguageCode = 'hi' | 'mr' | 'hinglish' | 'en';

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
  slug: string;
  pdfSlug: string;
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
  seoDescriptions: {
    main: string;
    pdf: string;
  };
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

export interface DeityMeta {
  slug: string;
  name: {
    hi: string;
    mr: string;
    en: string;
  };
  summary: string;
  recommendedDay: string;
}

export interface FestivalMeta {
  slug: string;
  name: {
    hi: string;
    mr: string;
    en: string;
  };
  summary: string;
  recommendedSlugs: string[];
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
