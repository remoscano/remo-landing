import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Articoli: un file .md per articolo, in src/content/insights/en o /it.
// translationKey collega la versione inglese a quella italiana dello stesso articolo.
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['GEO & AI Search', 'SEO', 'Conscious AI', 'Inner work']),
    lang: z.enum(['en', 'it']),
    translationKey: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights };
