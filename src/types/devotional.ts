export type DomainKey = 'aartipdf' | 'bhajanpdf' | 'mantrapdf';

export type LanguageCode = 'hi' | 'mr' | 'hinglish' | 'en';
export type SiteLocale = 'en' | 'hi' | 'mr';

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
  seoTitles?: Partial<Record<LanguageCode, string>>;
  seoDescriptions: Record<LanguageCode, string>;
  supportsAvartanCounter?: boolean;
  defaultAvartanTargets?: number[];
  variantSlugs?: string[];
  composer?: string;
  ragaTaal?: string;
  recitationMinutes: number;
  segments: TextSegment[];
  ritualContext: {
    whenToRecite: string;
    whenToReciteByLocale?: Partial<Record<LanguageCode, string>>;
    avartanRuleNote?: string;
    avartanRuleNoteByLocale?: Partial<Record<LanguageCode, string>>;
    traditionalSequenceNextSlug?: string;
    scienceAndMindfulnessNote: string;
    scienceAndMindfulnessNoteByLocale?: Partial<Record<LanguageCode, string>>;
    sourceNote?: string;
    sourceNoteByLocale?: Partial<Record<LanguageCode, string>>;
  };
  qa?: QaItem[];
  qaByLocale?: Partial<Record<LanguageCode, QaItem[]>>;
  meta?: Record<string, string | number | boolean>;
}

export interface QaItem {
  question: string;
  answer: string;
}

export interface ComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  steps?: string[];
}

export interface GuideArticle {
  slug: string;
  titles: Record<LanguageCode, string>;
  seoTitles: Record<LanguageCode, string>;
  seoDescriptions: Record<LanguageCode, string>;
  answerSummary: string;
  answerSummaryByLocale?: Partial<Record<LanguageCode, string>>;
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  relatedPrayerSlugs: string[];
  sourceNote: string;
  sourceNoteByLocale?: Partial<Record<LanguageCode, string>>;
  table?: ComparisonTable;
  tableByLocale?: Partial<Record<LanguageCode, ComparisonTable>>;
  sections: GuideSection[];
  sectionsByLocale?: Partial<Record<LanguageCode, GuideSection[]>>;
  qa: QaItem[];
  qaByLocale?: Partial<Record<LanguageCode, QaItem[]>>;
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
  summaryByLocale?: Partial<Record<LanguageCode, string>>;
  recommendedDay: string;
  recommendedDayByLocale?: Partial<Record<LanguageCode, string>>;
  guideNote?: string;
  guideNoteByLocale?: Partial<Record<LanguageCode, string>>;
  qa?: QaItem[];
  qaByLocale?: Partial<Record<LanguageCode, QaItem[]>>;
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
  summaryByLocale?: Partial<Record<LanguageCode, string>>;
  recommendedSlugs: string[];
  guideNote?: string;
  guideNoteByLocale?: Partial<Record<LanguageCode, string>>;
  quickTable?: ComparisonTable;
  quickTableByLocale?: Partial<Record<LanguageCode, ComparisonTable>>;
  qa?: QaItem[];
  qaByLocale?: Partial<Record<LanguageCode, QaItem[]>>;
}
