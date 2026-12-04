export function resolveTodayPanchang(date = new Date()) {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const dayName = days[date.getDay()] || 'Monday';
  return {
    heading: `${dayName} · Satsang & Abhang Songbook`,
    subtitle: 'Bundle 3+ Bhajans or Abhangs to automatically generate a Cover Page + Table of Contents PDF.',
    slugs: ['haripath', 'sundar-te-dhyan', 'achyutam-keshavam', 'vaishnava-jana-to'],
    festivalUrl: '/festival/ekadashi',
  };
}
