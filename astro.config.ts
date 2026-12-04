import { defineConfig } from 'astro/config';

const isGithubPages = Boolean(process.env.GITHUB_ACTIONS && !process.env.ASTRO_CUSTOM_DOMAIN);

const site =
  process.env.ASTRO_SITE ??
  (isGithubPages ? 'https://atharvamahamuni.github.io' : 'https://bhajanpdf.in');

const base =
  process.env.ASTRO_BASE ??
  (isGithubPages ? '/pdf-print-studio' : undefined);

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
