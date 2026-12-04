import type { DevotionalDocument } from '../../types/devotional';

export const sundarTeDhyan: DevotionalDocument = {
  id: 'bhajan-sundar-te-dhyan',
  domain: 'bhajanpdf',
  slug: 'sundar-te-dhyan',
  pdfSlug: 'sundar-te-dhyan-pdf',
  aliases: ['tukaram abhang', 'sundar te dhyan ubhe vitevari'],
  category: 'abhang',
  originLanguage: 'mr',
  deitySlugs: ['vitthal', 'krishna'],
  festivalSlugs: ['ekadashi', 'janmashtami'],
  dayOfWeek: ['wednesday', 'saturday'],
  composer: 'Sant Tukaram Maharaj',
  ragaTaal: 'Yaman / Bhimpalasi · Ektaal',
  recitationMinutes: 2,
  titles: {
    hi: 'सुंदर तें ध्यान उभे विटेवरी',
    mr: 'सुंदर तें ध्यान उभे विटेवरी',
    hinglish: 'Sundar Te Dhyan Ubhe Vitevari',
    en: 'Sundar Te Dhyan — Sant Tukaram Vitthal Abhang',
  },
  seoDescriptions: {
    main: 'Read Sant Tukaram’s Sundar Te Dhyan Abhang in Marathi Balbodh, Hindi, Hinglish, and English with Bhavarth and Raga notes.',
    pdf: 'Download vector Sundar Te Dhyan Abhang PDF for Ekadashi, Warkari satsang, and Pandharpur Vitthal bhajan booklets.',
  },
  segments: [
    {
      id: 'std-1',
      label: 'Abhang Verses 1–4',
      hi: 'सुंदर तें ध्यान उभे विटेवरी । कर कटावरी ठेवूनियां ॥ १ ॥\nतुळसी हार गळां कासे पीतांबर । आवडे निरंतर तें चि रूप ॥ २ ॥\nमकरकुंडलें तळपती श्रवणीं । कंठी कौस्तुभमणि विराजित ॥ ३ ॥\nतुका म्हणे माझें हें चि सर्व सुख । पाहीन श्रीमुख आवडीनें ॥ ४ ॥',
      mr: 'सुंदर तें ध्यान उभे विटेवरी । कर कटावरी ठेवूनियां ॥ १ ॥\nतुळसी हार गळां कासे पीतांबर । आवडे निरंतर तें चि रूप ॥ २ ॥\nमकरकुंडलें तळपती श्रवणीं । कंठी कौस्तुभमणि विराजित ॥ ३ ॥\nतुका म्हणे माझें हें चि सर्व सुख । पाहीन श्रीमुख आवडीनें ॥ ४ ॥',
      hinglish:
        'Sundar te dhyan ubhe vitevari, kara katavari thevuniya. (1)\nTulasi haar gala kase pitambar, avade nirantar te chi roop. (2)\nMakarkundale talapati shravani, kanthi kaustubh-mani virajit. (3)\nTuka mhane majhe he chi sarva sukh, pahin shrimukh avadine. (4)',
      en: 'How radiant is that meditative form standing upon the brick with hands resting at His waist! Wearing a Tulasi garland and golden yellow silk, adorned with fish-shaped earrings and the Kaustubha gem — Tukaram says, "This alone is all my joy: gazing lovingly upon Your serene face."',
      bhavarth_mr:
        'विटेवर समचरण उभे राहिलेले, गळ्यात तुळशीची माळ व कंबरेला पितांबर धारण केलेले श्री पांडुरंगाचे लोभस रूप पाहण्यातच सर्व सुख सामावले आहे, असे संत तुकाराम म्हणतात.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Sung at the opening of Pandharpur Vitthal bhajans, Ashadhi/Kartiki Ekadashi, and evening satsangs.',
    traditionalSequenceNextSlug: 'achyutam-keshavam',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'sukhkarta-dukhharta',
        label: 'Pair with Sukhkarta Dukhharta on AartiPDF.in',
        url: 'https://aartipdf.in/sukhkarta-dukhharta',
      },
    ],
    scienceAndMindfulnessNote: 'Visualizing a steady, calm posture ("ubhe vitevari") anchors meditative imagery alongside devotional singing.',
    sourceNote: 'Sant Tukaram Maharaj Gatha.',
  },
};
