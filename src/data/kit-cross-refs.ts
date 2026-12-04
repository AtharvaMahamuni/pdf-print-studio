import type { CrossSiteKitRef } from '../types/devotional';

export const CROSS_SITE_KIT_REFS: CrossSiteKitRef[] = [
  {
    slug: 'ganpati-atharvashirsha-pdf',
    domain: 'mantrapdf',
    titleEn: 'Sri Ganapati Atharvashirsha (Opening Invocation)',
    titleHi: 'श्री गणपति अथर्वशीर्ष',
    titleMr: 'श्री गणपती अथर्वशीर्ष',
    originLanguage: 'sa',
    segments: [
      {
        id: 'ga-bkit',
        label: 'Shanti Mantra & Opening',
        hi: 'ॐ भद्रं कर्णेभिः शृणुयाम देवाः । भद्रं पश्येमाक्षभिर्यजत्राः ॥\nनमस्ते गणपतये । त्वमेव प्रत्यक्षं तत्त्वमसि । ॐ गं गणपतये नमः ॥',
        mr: 'ॐ भद्रं कर्णेभिः शृणुयाम देवाः । भद्रं पश्येमाक्षभिर्यजत्राः ॥\nनमस्ते गणपतये । त्वमेव प्रत्यक्षं तत्त्वमसि । ॐ गं गणपतये नमः ॥',
        hinglish: 'Om bhadram karnebhih shrunuyama devah. Namaste Ganapataye. Om Gam Ganapataye Namah.',
        en: 'May we hear and see what is auspicious. Salutations to Ganapati.',
      },
    ],
  },
  {
    slug: 'gayatri-mantra-pdf',
    domain: 'mantrapdf',
    titleEn: 'Gayatri Mantra',
    titleHi: 'गायत्री मंत्र',
    titleMr: 'गायत्री मंत्र',
    originLanguage: 'sa',
    segments: [
      {
        id: 'gayatri-bkit',
        label: 'Rigveda 3.62.10',
        hi: 'ॐ भूर्भुवः स्वः । तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥',
        mr: 'ॐ भूर्भुवः स्वः । तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥',
        hinglish: 'Om Bhur Bhuvah Svah, Tat-savitur varenyam bhargo devasya dhimahi, Dhiyo yo nah prachodayat.',
        en: 'We meditate upon the supreme radiance of Savitur; may That illumine our intellect.',
      },
    ],
  },
  {
    slug: 'sukhkarta-dukhharta-ganpati-aarti-pdf',
    domain: 'aartipdf',
    titleEn: 'Sukhkarta Dukhharta (Ganpati Aarti)',
    titleHi: 'सुखकर्ता दुःखहर्ता (गणपति आरती)',
    titleMr: 'सुखकर्ता दुःखहर्ता (गणपती आरती)',
    originLanguage: 'mr',
    segments: [
      {
        id: 'sd-bkit',
        label: 'Stanza 1 & Dhrupad',
        hi: 'सुखकर्ता दुःखहर्ता वार्ता विघ्नाची । नुरवी पुरवी प्रेम कृपा जयाची ॥\nजय देव जय देव जय मंगलमूर्ती । दर्शनमात्रे मनकामना पुरती ॥',
        mr: 'सुखकर्ता दुःखहर्ता वार्ता विघ्नाची । नुरवी पुरवी प्रेम कृपा जयाची ॥\nजय देव जय देव जय मंगलमूर्ती । दर्शनमात्रे मनकामना पुरती ॥',
        hinglish: 'Sukhkarta dukhharta varta vighnachi, nurvi purvi prem krupa jayachi. Jai dev jai dev jai Mangalmurti.',
        en: 'Giver of joy and remover of sorrow; Hail to Mangalmurti.',
      },
    ],
  },
];

export function getCrossSiteKitRef(slug: string): CrossSiteKitRef | undefined {
  return CROSS_SITE_KIT_REFS.find((item) => item.slug === slug);
}
