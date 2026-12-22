import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

/** Artículos en src/content/blog/{idioma}/{slug}.md. "key" une las versiones del mismo artículo en varios idiomas. */
const blog = defineCollection({
  loader: glob({ pattern: '{es,ca,de,en}/*.md', base: './src/content/blog', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    key: z.string(),
    title: z.string().max(70),
    description: z.string().max(160),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    service: z.enum(['ai', 'ads', 'seo', 'tracking', 'leads', 'cro', 'social', 'consulting']),
    draft: z.boolean().default(false),
  }),
});
export const collections = { blog };
