import type { DevotionalDocument } from '../../types/devotional';

export const achyutamKeshavam: DevotionalDocument = {
  id: 'bhajan-achyutam-keshavam',
  domain: 'bhajanpdf',
  slug: 'achyutam-keshavam',
  pdfSlug: 'achyutam-keshavam-pdf',
  aliases: ['achyutam keshavam krishna damodaram'],
  category: 'bhajan',
  originLanguage: 'hi',
  deitySlugs: ['krishna', 'vishnu'],
  festivalSlugs: ['ekadashi', 'janmashtami'],
  dayOfWeek: ['wednesday', 'thursday'],
  composer: 'Traditional Krishna Bhajan',
  ragaTaal: 'Shivaranjani · Keherwa',
  recitationMinutes: 3,
  titles: {
    hi: 'अच्युतम केशवम कृष्ण दामोदरम्',
    mr: 'अच्युतम केशवम कृष्ण दामोदरम्',
    hinglish: 'Achyutam Keshavam Krishna Damodaram',
    en: 'Achyutam Keshavam — Devotional Krishna Bhajan',
  },
  seoDescriptions: {
    main: 'Read Achyutam Keshavam Krishna Damodaram lyrics in Hindi, Marathi, Hinglish, and English with Raga notes and Bhavarth.',
    pdf: 'Download vector Achyutam Keshavam PDF for Krishna Janmashtami and Bhajan Mandal booklets.',
  },
  segments: [
    {
      id: 'ak-1',
      label: 'Chorus & Meera / Shabari Verses',
      hi: 'अच्युतम केशवं कृष्ण दामोदरं, राम नारायणं जानकी वल्लभम् ॥\nकौन कहते हैं भगवान आते नहीं, तुम भक्त मीरा के जैसे बुलाते नहीं ॥\nकौन कहते हैं भगवान खाते नहीं, बेर शबरी के जैसे खिलाते नहीं ॥',
      mr: 'अच्युतम केशवं कृष्ण दामोदरं, राम नारायणं जानकी वल्लभम् ॥\nकौन कहते हैं भगवान आते नहीं, तुम भक्त मीरा के जैसे बुलाते नहीं ॥\nकौन कहते हैं भगवान खाते नहीं, बेर शबरी के जैसे खिलाते नहीं ॥',
      hinglish:
        'Achyutam Keshavam Krishna Damodaram, Rama Narayanam Janaki Vallabham.\nKaun kehte hain Bhagavan aate nahi, tum bhakt Meera ke jaise bulate nahi.\nKaun kehte hain Bhagavan khate nahi, ber Shabari ke jaise khilate nahi.',
      en: 'Praise to the Imperishable Keshava, Krishna Damodara, Rama Narayana, beloved of Janaki. Who says the Divine does not come? Simply call with the sincerity of Meera, and offer with the love of Shabari.',
      bhavarth_hi: 'निश्छल प्रेम और श्रद्धा (मीराबाई और शबरी की तरह) से पुकारने पर भगवान भक्त के हृदय में सहज ही प्रकट होते हैं।',
    },
    {
      id: 'ak-2',
      label: 'Yashoda / Gopi & Closing Verses',
      hi: 'कौन कहते हैं भगवान सोते नहीं, माँ यशोदा के जैसे सुलाते नहीं ॥\nकौन कहते हैं भगवान नाचते नहीं, गोपियों की तरह तुम नचाते नहीं ॥\nनाम जपते चलो काम करते चलो, हर समय कृष्ण का ध्यान करते चलो ॥\nअच्युतम केशवं कृष्ण दामोदरं, राम नारायणं जानकी वल्लभम् ॥',
      mr: 'कौन कहते हैं भगवान सोते नहीं, माँ यशोदा के जैसे सुलाते नहीं ॥\nकौन कहते हैं भगवान नाचते नहीं, गोपियों की तरह तुम नचाते नहीं ॥\nनाम जपते चलो काम करते चलो, हर समय कृष्ण का ध्यान करते चलो ॥\nअच्युतम केशवं कृष्ण दामोदरं, राम नारायणं जानकी वल्लभम् ॥',
      hinglish:
        'Kaun kehte hain Bhagavan sote nahi, Maa Yashoda ke jaise sulate nahi.\nKaun kehte hain Bhagavan nachate nahi, Gopiyon ki tarah tum nachate nahi.\nNaam japte chalo kaam karte chalo, har samay Krishna ka dhyan karte chalo.\nAchyutam Keshavam Krishna Damodaram, Rama Narayanam Janaki Vallabham.',
      en: 'Keep chanting His sacred name while fulfilling your daily duties; keep serene remembrance of Krishna in your heart.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Sung in family bhajans, Janmashtami evenings, and joyful group satsangs.',
    traditionalSequenceNextSlug: 'vaishnava-jana-to',
    pujaKitPairings: [
      {
        domain: 'aartipdf',
        slug: 'sukhkarta-dukhharta',
        label: 'Close Satsang with Aarti on AartiPDF.in',
        url: 'https://aartipdf.in/sukhkarta-dukhharta',
      },
    ],
    scienceAndMindfulnessNote: 'Call-and-response refrain structure creates effortless emotional warmth during group singing.',
  },
};
