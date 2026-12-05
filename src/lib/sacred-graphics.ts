export type WatermarkTheme =
  | 'sri-yantra'
  | 'ganesh-lotus'
  | 'shiva-trishul'
  | 'surya-chakra'
  | 'aarti-diya'
  | 'satsang-veena';

export interface WatermarkDocRef {
  slug: string;
  titleEn?: string;
}

/** Resolve the most fitting faint PDF background watermark graphic for the selected content. */
export function resolveWatermarkTheme(
  docs: WatermarkDocRef[],
  siteBrand = ''
): WatermarkTheme {
  const combined = docs.map((d) => `${d.slug} ${d.titleEn || ''}`).join(' ').toLowerCase();

  if (docs.length <= 1) {
    if (/suktam|lakshmi|devi|durga-mata/.test(combined) && !/aarti/.test(combined)) {
      return 'sri-yantra';
    }
    if (/shiva|shiv|mahamrityunjaya|lavthavti/.test(combined)) {
      return 'shiva-trishul';
    }
    if (/ganpati|ganesh|sankatnashan|sukhkarta/.test(combined)) {
      return 'ganesh-lotus';
    }
    if (/gayatri|pushpanjali/.test(combined)) {
      return 'surya-chakra';
    }
    if (/haripath|sundar|achyutam|vaishnava|bhajan|abhang/.test(combined)) {
      return 'satsang-veena';
    }
    if (/aarti/.test(combined)) {
      return 'aarti-diya';
    }
  }

  const brand = siteBrand.toLowerCase();
  if (brand.includes('aarti')) return 'aarti-diya';
  if (brand.includes('bhajan')) return 'satsang-veena';
  return 'sri-yantra';
}

function petalRing(count: number, innerR: number, outerR: number, widthDeg: number): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (i * 360) / count;
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const x1 = 200 + innerR * Math.cos(rad(a - widthDeg));
    const y1 = 200 + innerR * Math.sin(rad(a - widthDeg));
    const x2 = 200 + outerR * Math.cos(rad(a));
    const y2 = 200 + outerR * Math.sin(rad(a));
    const x3 = 200 + innerR * Math.cos(rad(a + widthDeg));
    const y3 = 200 + innerR * Math.sin(rad(a + widthDeg));
    parts.push(
      `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${x2.toFixed(1)} ${y2.toFixed(1)} ${x3.toFixed(1)} ${y3.toFixed(1)}" />`
    );
  }
  return parts.join('');
}

/** Faint champagne-gold sacred vector artwork designed to stay legible beneath dark verse text. */
export function getWatermarkSvg(theme: WatermarkTheme): string {
  const stroke = '#e4cfa9';
  const accent = '#eddcc0';

  if (theme === 'ganesh-lotus') {
    const outerPetals = petalRing(16, 118, 158, 9);
    const innerPetals = petalRing(8, 72, 116, 17);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="200" cy="200" r="172" stroke-dasharray="6 6" />
      <circle cx="200" cy="200" r="120" />
      <circle cx="200" cy="200" r="74" />
      ${outerPetals}
      ${innerPetals}
      <path d="M200 144 V256 M144 200 H256" stroke-width="2.2" />
      <path d="M200 144 H240 M256 200 V240 M200 256 H160 M144 200 V160" stroke-width="2.2" />
      <circle cx="176" cy="176" r="4" fill="${accent}" />
      <circle cx="224" cy="176" r="4" fill="${accent}" />
      <circle cx="224" cy="224" r="4" fill="${accent}" />
      <circle cx="176" cy="224" r="4" fill="${accent}" />
      <circle cx="200" cy="200" r="9" fill="${accent}" />
    </svg>`;
  }

  if (theme === 'shiva-trishul') {
    const rays = petalRing(12, 128, 162, 10);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="200" cy="200" r="174" stroke-dasharray="4 6" />
      <circle cx="200" cy="200" r="130" />
      ${rays}
      <line x1="200" y1="62" x2="200" y2="338" stroke-width="2.6" />
      <path d="M164 118 C164 156 236 156 236 118" stroke-width="2.4" />
      <path d="M164 118 L156 96 L172 110 M236 118 L244 96 L228 110" stroke-width="2" />
      <path d="M200 62 L192 84 L208 84 Z" fill="${accent}" />
      <polygon points="174,186 226,186 174,234 226,234" stroke-width="2" fill="${accent}" fill-opacity="0.25" />
      <path d="M238 148 A36 36 0 1 1 178 124 A28 28 0 1 0 238 148 Z" stroke-width="1.5" />
      <line x1="176" y1="264" x2="224" y2="264" stroke-width="1.8" />
      <line x1="176" y1="274" x2="224" y2="274" stroke-width="1.8" />
      <line x1="176" y1="284" x2="224" y2="284" stroke-width="1.8" />
    </svg>`;
  }

  if (theme === 'surya-chakra') {
    const rays12 = Array.from({ length: 12 }, (_, i) => {
      const a = (i * 30 * Math.PI) / 180;
      const aL = ((i * 30 - 7) * Math.PI) / 180;
      const aR = ((i * 30 + 7) * Math.PI) / 180;
      return `<polygon points="${(200 + 178 * Math.cos(a)).toFixed(1)},${(200 + 178 * Math.sin(a)).toFixed(1)} ${(200 + 114 * Math.cos(aL)).toFixed(1)},${(200 + 114 * Math.sin(aL)).toFixed(1)} ${(200 + 114 * Math.cos(aR)).toFixed(1)},${(200 + 114 * Math.sin(aR)).toFixed(1)}" />`;
    }).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round">
      <circle cx="200" cy="200" r="184" stroke-dasharray="5 5" />
      ${rays12}
      <circle cx="200" cy="200" r="114" stroke-width="2" />
      <circle cx="200" cy="200" r="76" />
      <polygon points="200,130 260,235 140,235" stroke-width="1.8" />
      <polygon points="200,270 260,165 140,165" stroke-width="1.8" />
      <circle cx="200" cy="200" r="16" fill="${accent}" />
    </svg>`;
  }

  if (theme === 'aarti-diya') {
    const aura = petalRing(16, 138, 174, 8);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none" stroke="${stroke}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="200" cy="200" r="182" stroke-dasharray="4 6" />
      <circle cx="200" cy="180" r="138" />
      ${aura}
      <path d="M200 78 C228 118 240 144 240 166 C240 188 222 204 200 204 C178 204 160 188 160 166 C160 144 172 118 200 78 Z" fill="${accent}" fill-opacity="0.32" stroke-width="2.2" />
      <path d="M200 116 C214 140 220 156 220 170 C220 182 211 191 200 191 C189 191 180 182 180 170 C180 156 186 140 200 116 Z" />
      <path d="M96 220 C112 270 152 294 200 294 C248 294 288 270 304 220 H96 Z" fill="${accent}" fill-opacity="0.22" stroke-width="2.4" />
      <path d="M126 220 C142 252 170 268 200 268 C230 268 258 252 274 220" />
      <path d="M168 294 L154 322 H246 L232 294" stroke-width="2.2" />
      <ellipse cx="200" cy="322" rx="58" ry="8" />
    </svg>`;
  }

  if (theme === 'satsang-veena') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="200" cy="200" r="178" stroke-dasharray="5 6" />
      <circle cx="200" cy="200" r="144" />
      <!-- Graceful Tanpura / Veena along diagonal -->
      <g transform="rotate(-24 200 200)">
        <ellipse cx="200" cy="276" rx="56" ry="64" fill="${accent}" fill-opacity="0.24" stroke-width="2.2" />
        <ellipse cx="200" cy="272" rx="34" ry="40" />
        <rect x="190" y="72" width="20" height="148" rx="6" stroke-width="2" />
        <line x1="195" y1="84" x2="195" y2="276" />
        <line x1="200" y1="84" x2="200" y2="276" />
        <line x1="205" y1="84" x2="205" y2="276" />
        <circle cx="200" cy="64" r="14" stroke-width="2" />
        <line x1="176" y1="88" x2="224" y2="88" stroke-width="2" />
        <line x1="178" y1="106" x2="222" y2="106" stroke-width="2" />
      </g>
      <!-- Twin Manjira / Kartal Cymbals -->
      <circle cx="96" cy="144" r="24" stroke-width="2" />
      <circle cx="96" cy="144" r="9" />
      <circle cx="304" cy="252" r="24" stroke-width="2" />
      <circle cx="304" cy="252" r="9" />
      <path d="M126 110 Q144 92 162 110 M276 218 Q294 200 312 218" stroke-width="1.4" />
    </svg>`;
  }

  // Default: Sri Yantra (Sacred 9-triangle geometry + 16/8 petal lotus + Bhupura outer gates)
  const lotus16 = petalRing(16, 118, 144, 9);
  const lotus8 = petalRing(8, 92, 118, 17);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round">
    <path d="M36 74 H74 V36 H162 V54 H238 V36 H326 V74 H364 V162 H346 V238 H364 V326 H326 V364 H238 V346 H162 V364 H74 V326 H36 V238 H54 V162 H36 Z" stroke-width="1.8" />
    <circle cx="200" cy="200" r="146" />
    <circle cx="200" cy="200" r="118" />
    <circle cx="200" cy="200" r="92" />
    ${lotus16}
    ${lotus8}
    <polygon points="200,112 278,246 122,246" stroke-width="1.7" />
    <polygon points="200,288 278,154 122,154" stroke-width="1.7" />
    <polygon points="200,132 258,232 142,232" />
    <polygon points="200,268 258,168 142,168" />
    <polygon points="200,156 238,220 162,220" />
    <polygon points="200,244 238,180 162,180" />
    <polygon points="200,176 220,210 180,210" />
    <polygon points="200,224 220,190 180,190" />
    <circle cx="200" cy="200" r="5" fill="${accent}" />
  </svg>`;
}
