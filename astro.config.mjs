// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import remarkDedupeTitle from './src/lib/remark-dedupe-title.mjs';

export default defineConfig({
  site: 'https://jeadie.xyz',
  // `cv.html` rather than `cv/index.html`, so the old Jekyll URLs keep working.
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [sitemap()],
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
