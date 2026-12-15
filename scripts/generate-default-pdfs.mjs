import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { $typst, TypstSnippet } from '@myriaddreamin/typst.ts/dist/esm/contrib/snippet.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distPdfsDir = path.join(root, 'dist', 'pdfs');
const assetsDir = path.join(root, 'public', 'pdf-assets');
mkdirSync(distPdfsDir, { recursive: true });

const tStart = performance.now();

// Bundle domain prayers, site metadata & Typst builder once in memory
const bundled = await esbuild.build({
  stdin: {
    contents: `
      export { PRAYERS } from './src/data/prayers/index.ts';
      export { SITE_CONFIG } from './src/data/site.ts';
      export { buildTypstSource, docToPdfRenderDoc, resolveWatermarkSvgForOptions } from './src/lib/typst-pdf.ts';
    `,
    resolveDir: root,
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  packages: 'external',
});

const b64 = Buffer.from(bundled.outputFiles[0].text).toString('base64');
const mod = await import(`data:text/javascript;base64,${b64}`);

const fontBuffers = [
  'NotoSerifDevanagari-Regular.ttf',
  'NotoSerifDevanagari-Bold.ttf',
  'NotoSansDevanagari-Regular.ttf',
  'NotoSans-Regular.ttf',
].map((f) => new Uint8Array(readFileSync(path.join(assetsDir, f))));

$typst.setCompilerInitOptions({
  getModule: () => ({
    module_or_path: new Uint8Array(readFileSync(path.join(assetsDir, 'typst_ts_web_compiler_bg.wasm'))),
  }),
});
$typst.setRendererInitOptions({
  getModule: () => ({
    module_or_path: new Uint8Array(readFileSync(path.join(assetsDir, 'typst_ts_renderer_bg.wasm'))),
  }),
});
$typst.use(TypstSnippet.disableDefaultFontAssets(), TypstSnippet.preloadFonts(fontBuffers));

const origin = (process.env.ASTRO_SITE || mod.SITE_CONFIG.canonicalOrigin).replace(/\/$/, '');
const basePrefix = (process.env.ASTRO_BASE || '').replace(/\/$/, '');
const siteBrand = `${mod.SITE_CONFIG.brandName}.in`;
const domainKey = mod.SITE_CONFIG.domainKey;
const langs = ['hi', 'mr', 'hinglish', 'en'];

const bookletConfigByDomain = {
  aartipdf: { indices: [0, 2, 5], avartan: false },
  mantrapdf: { indices: [0, 1], avartan: true },
  bhajanpdf: { indices: [0, 1, 2], avartan: false },
};
const bookletSpec = bookletConfigByDomain[domainKey] || { indices: [0, 1], avartan: false };

async function emitPair(key, opts) {
  const watermarkSvg = mod.resolveWatermarkSvgForOptions(opts);
  if (watermarkSvg) {
    await $typst.mapShadow('/sacred-watermark.svg', new TextEncoder().encode(watermarkSvg));
  }
  const mainContent = mod.buildTypstSource(opts);
  const svg = await $typst.svg({ mainContent });
  const pdfBytes = await $typst.pdf({ mainContent });
  if (!pdfBytes) {
    throw new Error(`Failed prebuilding PDF for ${key}`);
  }
  writeFileSync(path.join(distPdfsDir, `${key}.svg`), svg, 'utf8');
  writeFileSync(path.join(distPdfsDir, `${key}.pdf`), pdfBytes);
  return { pdfLen: pdfBytes.byteLength, svgLen: Buffer.byteLength(svg) };
}

let count = 0;
let totalPdfBytes = 0;

for (const doc of mod.PRAYERS) {
  const renderDoc = mod.docToPdfRenderDoc(doc);
  for (const lang of langs) {
    const locPrefix = lang === 'mr' ? '/mr' : lang === 'hinglish' ? '/hinglish' : '';
    const pageUrl = `${origin}${basePrefix}${locPrefix}/${doc.slug}/`;
    const res = await emitPair(`${doc.slug}-${lang}`, {
      docs: [renderDoc],
      primaryLang: lang,
      layout: 'single',
      theme: 'temple-manuscript',
      includeAvartanGrid: Boolean(doc.supportsAvartanCounter),
      avartanGridCount: 21,
      includeWatermark: true,
      fontSizePt: 11,
      siteBrand,
      siteUrl: pageUrl,
    });
    count++;
    totalPdfBytes += res.pdfLen;
  }
}

const defaultBookletDocs = bookletSpec.indices
  .map((idx) => mod.PRAYERS[idx])
  .filter(Boolean)
  .map(mod.docToPdfRenderDoc);

if (defaultBookletDocs.length > 0) {
  for (const lang of langs) {
    const locPrefix = lang === 'hi' || lang === 'mr' || lang === 'hinglish' ? `/${lang}` : '';
    const pageUrl = `${origin}${basePrefix}${locPrefix}/booklet-builder/`;
    const res = await emitPair(`default-booklet-${lang}`, {
      docs: defaultBookletDocs,
      primaryLang: lang,
      layout: 'single',
      theme: 'temple-manuscript',
      includeAvartanGrid: bookletSpec.avartan,
      avartanGridCount: 21,
      includeWatermark: true,
      fontSizePt: 11,
      siteBrand,
      siteUrl: pageUrl,
    });
    count++;
    totalPdfBytes += res.pdfLen;
  }
}

const elapsedMs = Math.round(performance.now() - tStart);
console.log(
  `✓ Pre-built ${count} default PDF/SVG pairs (${Math.round(totalPdfBytes / 1024)} KB PDFs) in ${elapsedMs}ms.`
);
