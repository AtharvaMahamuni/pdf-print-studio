export function resolveTodayPanchang(date = new Date()) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = days[date.getDay()] || 'Monday';
  return {
    heading: `${dayName} · Satsang & Abhang Songbook`,
    subtitle: 'Bundle 3+ Bhajans or Abhangs to automatically generate a Cover Page + Table of Contents PDF.',
    slugs: ['haripath-abhang-pdf', 'sundar-te-dhyan-abhang-pdf', 'achyutam-keshavam-bhajan-pdf', 'vaishnava-jana-to-bhajan-pdf'],
    festivalUrl: '/festival/ekadashi',
  };
}
