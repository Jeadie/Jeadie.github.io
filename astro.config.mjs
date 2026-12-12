// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { designNames } from './src/lib/designs.mjs';
import remarkDedupeTitle from './src/lib/remark-dedupe-title.mjs';

const design = process.env.SITE_DESIGN ?? 'receipt';
const designBase = process.env.SITE_DESIGN_BASE;
if (!designNames.includes(design)) throw new Error(`Unknown site design: ${design}`);

export default defineConfig({
  site: 'https://jeadie.xyz',
  // `cv.html` rather than `cv/index.html`, so the old Jekyll URLs keep working.
  build: { format: 'file' },
  trailingSlash: 'never',
  base: designBase ?? '/',
  integrations: designBase ? [] : [sitemap()],
  vite: {
    resolve: { alias: { '@design': fileURLToPath(new URL(`./src/designs/${design}`, import.meta.url)) } },
    // Every design uses the public assets copied by the root build.
    build: { copyPublicDir: !designBase },
  },
  markdown: {
    // KaTeX needs the remark/rehype pipeline; Astro's default (Sätteri) cannot render math.
    processor: unified({
      remarkPlugins: [remarkMath, remarkDedupeTitle],
      rehypePlugins: [rehypeKatex],
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
    },
  },
});
