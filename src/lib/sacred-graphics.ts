export type WatermarkTheme =
  | 'ganesh-face'
  | 'shiva-damaru'
  | 'devi-minimal'
  | 'surya-minimal'
  | 'hanuman-minimal'
  | 'bhajan-minimal';

export interface WatermarkDocRef {
  slug: string;
  titleEn?: string;
}

/** Resolve minimal corner sacred motif matched to the devotional text. */
export function resolveWatermarkTheme(
  docs: WatermarkDocRef[],
  siteBrand = ''
): WatermarkTheme {
  const combined = docs.map((d) => `${d.slug} ${d.titleEn || ''}`).join(' ').toLowerCase();

  if (docs.length <= 1) {
    if (/hanuman|maruti|bajrang|sankat-mochan/.test(combined)) {
      return 'hanuman-minimal';
    }
    if (/ganpati|ganesh|sankatnashan|sukhkarta/.test(combined)) {
      return 'ganesh-face';
    }
    if (/shiva|shiv|mahamrityunjaya|lavthavti/.test(combined)) {
      return 'shiva-damaru';
    }
    if (/suktam|laxmi|lakshmi|mahalakshmi|devi|durga|ambe/.test(combined)) {
      return 'devi-minimal';
    }
    if (/gayatri|pushpanjali/.test(combined)) {
      return 'surya-minimal';
    }
    if (/kunj|bihari|krishna|govind|jagdish|haripath|sundar|achyutam|vaishnava|bhajan|abhang/.test(combined)) {
      return 'bhajan-minimal';
    }
  }

  const brand = siteBrand.toLowerCase();
  if (brand.includes('bhajan')) return 'bhajan-minimal';
  if (brand.includes('aarti')) return 'ganesh-face';
  return 'devi-minimal';
}

/** Ultra-minimal fine-line champagne-gold motifs anchored softly in the lower-right corner. */
export function getWatermarkSvg(theme: WatermarkTheme): string {
  const stroke = '#e0cab0';

  if (theme === 'ganesh-face') {
    // Minimal continuous-line Ganpati profile (mukut, serene eye, tilak U, flowing ear, Vakratunda trunk & Ekadanta tusk)
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <!-- Graceful 3-tier Mukut & Kalash -->
      <circle cx="132" cy="34" r="2.4" fill="${stroke}" />
      <path d="M116 64 C118 52 124 43 132 39 C140 43 146 52 148 64" stroke-width="1.6" />
      <path d="M104 75 Q132 64 160 76" stroke-width="1.9" />
      <path d="M110 68 Q132 59 154 68" stroke-width="1.3" />
      <!-- Auspicious U-Tilak & Bindu + Serene Meditative Eye -->
      <path d="M119 80 C119 88 128 88 128 80" stroke-width="1.4" />
      <circle cx="123.5" cy="83.5" r="1.4" fill="${stroke}" />
      <path d="M106 103 Q120 96 134 103" stroke-width="1.9" />
      <!-- Flowing Ganesha Ear -->
      <path d="M156 80 C188 77 207 102 203 132 C199 156 177 166 156 154" stroke-width="1.9" />
      <path d="M164 102 C180 102 189 116 185 133" stroke-width="1.2" />
      <!-- Continuous Forehead & Curving Vakratunda Trunk -->
      <path d="M104 76 C97 93 97 115 93 139 C89 168 104 192 133 195 C155 197 169 183 163 168 C158 158 145 162 150 174" stroke-width="2.2" />
      <!-- Single Curved Ekadanta Tusk -->
      <path d="M93 139 C78 146 66 142 62 131 C70 136 83 135 93 129" stroke-width="1.8" />
      <!-- Minimal Lotus Asana Petal Base -->
      <path d="M68 207 Q132 215 196 207" stroke-width="1.4" />
      <path d="M114 208 C122 197 136 197 144 208" stroke-width="1.4" />
    </svg>`;
  }

  if (theme === 'shiva-damaru') {
    // Minimal Shiva Damaru with knotted cord beaters & crescent Chandrama
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <!-- Crescent Moon above -->
      <path d="M174 44 A26 26 0 1 1 132 72 A21 21 0 1 0 174 44 Z" stroke-width="1.7" />
      <!-- Tilted Damaru hourglass body -->
      <g transform="rotate(-18 146 142)">
        <ellipse cx="146" cy="96" rx="34" ry="9" />
        <path d="M112 96 C122 128 134 134 138 142 C134 150 122 156 112 188" />
        <path d="M180 96 C170 128 158 134 154 142 C158 150 170 156 180 188" />
        <ellipse cx="146" cy="188" rx="34" ry="9" />
        <line x1="134" y1="142" x2="158" y2="142" stroke-width="2.4" />
        <!-- Beater cords & knots -->
        <path d="M134 142 Q102 156 96 176" stroke-width="1.6" />
        <circle cx="95" cy="179" r="4" fill="${stroke}" />
        <path d="M158 142 Q190 124 196 104" stroke-width="1.6" />
        <circle cx="197" cy="101" r="4" fill="${stroke}" />
      </g>
      <!-- Quiet Tripundra lines -->
      <line x1="56" y1="194" x2="96" y2="194" stroke-width="1.6" />
      <line x1="56" y1="203" x2="96" y2="203" stroke-width="1.6" />
    </svg>`;
  }

  if (theme === 'devi-minimal') {
    // Minimal Devi blooming lotus + subtle tiger/lioness brow & serene half crown
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <!-- Graceful Tiger/Simha minimal corner profile -->
      <path d="M134 74 L144 54 L160 68 C178 66 196 78 202 98 C206 114 196 130 184 138" />
      <path d="M150 86 Q164 82 174 90" />
      <path d="M184 104 Q192 108 188 116" />
      <path d="M168 62 L176 52 M156 58 L160 48" stroke-width="1.4" />
      <!-- Minimal Sacred Lotus blossom beneath -->
      <path d="M128 196 C128 164 148 144 148 144 C148 144 168 164 168 196" />
      <path d="M128 196 C108 180 100 158 112 148 C122 156 128 176 128 196" />
      <path d="M168 196 C188 180 196 158 184 148 C174 156 168 176 168 196" />
      <path d="M92 204 Q148 214 204 204" stroke-width="1.5" />
    </svg>`;
  }

  if (theme === 'surya-minimal') {
    // Half-rising dawn sun in bottom-right corner with minimal clean rays
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round">
      <line x1="56" y1="212" x2="218" y2="212" stroke-width="1.6" />
      <path d="M108 212 A46 46 0 0 1 200 212" stroke-width="2.1" />
      <line x1="154" y1="126" x2="154" y2="148" />
      <line x1="108" y1="144" x2="122" y2="160" />
      <line x1="200" y1="144" x2="186" y2="160" />
      <line x1="78" y1="180" x2="98" y2="188" />
      <line x1="214" y1="176" x2="202" y2="184" />
    </svg>`;
  }

  if (theme === 'hanuman-minimal') {
    // Minimal Hanuman Gada (mace) tilted cleanly alongside rising dawn arc
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none" stroke="${stroke}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      <path d="M126 60 A44 44 0 0 1 206 86" stroke-width="1.4" stroke-dasharray="4 4" />
      <g transform="rotate(-24 144 136)">
        <line x1="144" y1="54" x2="144" y2="140" stroke-width="2.2" />
        <line x1="136" y1="58" x2="152" y2="58" stroke-width="1.8" />
        <circle cx="144" cy="172" r="32" />
        <path d="M120 156 Q144 166 168 156 M116 178 Q144 188 172 178" stroke-width="1.4" />
        <path d="M144 140 L144 204" stroke-width="1.4" />
      </g>
    </svg>`;
  }

  // Bhajan / Vitthal / Krishna: Minimal slanted Bansuri flute + graceful Peacock feather (Morpankh)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <!-- Minimal Morpankh curve -->
    <path d="M174 198 C174 140 164 92 146 54" stroke-width="1.6" />
    <ellipse cx="144" cy="68" rx="18" ry="26" transform="rotate(-14 144 68)" />
    <ellipse cx="145" cy="68" rx="8" ry="12" transform="rotate(-14 145 68)" />
    <circle cx="145" cy="68" r="3" fill="${stroke}" />
    <!-- Diagonal slender Bansuri flute -->
    <g transform="rotate(-26 144 156)">
      <rect x="64" y="150" width="152" height="12" rx="6" />
      <circle cx="116" cy="156" r="2.2" fill="${stroke}" />
      <circle cx="132" cy="156" r="2.2" fill="${stroke}" />
      <circle cx="148" cy="156" r="2.2" fill="${stroke}" />
      <circle cx="164" cy="156" r="2.2" fill="${stroke}" />
    </g>
  </svg>`;
}
