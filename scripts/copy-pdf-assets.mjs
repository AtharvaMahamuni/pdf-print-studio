import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'pdf-assets');
mkdirSync(outDir, { recursive: true });

const wasmPairs = [
  [
    path.join(root, 'node_modules/@myriaddreamin/typst-ts-web-compiler/pkg/typst_ts_web_compiler_bg.wasm'),
    path.join(outDir, 'typst_ts_web_compiler_bg.wasm'),
  ],
  [
    path.join(root, 'node_modules/@myriaddreamin/typst-ts-renderer/pkg/typst_ts_renderer_bg.wasm'),
    path.join(outDir, 'typst_ts_renderer_bg.wasm'),
  ],
];

for (const [src, dest] of wasmPairs) {
  if (existsSync(src)) {
    copyFileSync(src, dest);
  }
}

const systemFonts = [
  ['/usr/share/fonts/truetype/noto/NotoSerifDevanagari-Regular.ttf', 'NotoSerifDevanagari-Regular.ttf'],
  ['/usr/share/fonts/truetype/noto/NotoSerifDevanagari-Bold.ttf', 'NotoSerifDevanagari-Bold.ttf'],
  ['/usr/share/fonts/truetype/noto/NotoSansDevanagari-Regular.ttf', 'NotoSansDevanagari-Regular.ttf'],
  ['/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf', 'NotoSans-Regular.ttf'],
];

for (const [src, name] of systemFonts) {
  const dest = path.join(outDir, name);
  if (!existsSync(dest) && existsSync(src)) {
    copyFileSync(src, dest);
  }
}
