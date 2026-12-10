import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string().optional(),
  summary: z.string().optional(),
  // Jekyll permalinks. Only the last segment is used, as the entry id.
  permalink: z.string().optional(),
});

/** Use the Jekyll permalink slug when there is one, so URLs do not change. */
function collection(base: string) {
  return defineCollection({
    loader: glob({
      pattern: '*.md',
      base,
      generateId: ({ entry, data }) =>
        typeof data.permalink === 'string'
          ? data.permalink.split('/').filter(Boolean).pop()!
          : entry.replace(/\.md$/, ''),
    }),
    schema,
  });
}

export const collections = {
  note: collection('./src/content/note'),
  ideas: collection('./src/content/ideas'),
  blog: collection('./src/content/blog'),
  pages: collection('./src/content/pages'),
};
