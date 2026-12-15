import { defineConfig } from 'astro/config';

const site = process.env.ASTRO_SITE || 'https://bhajanpdf.in';
const base = process.env.ASTRO_BASE || undefined;

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
