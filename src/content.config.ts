import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { productIds } from './data/products';
import { sectorIds } from './data/sectors';

// Articoli: un file .md per articolo, in src/content/insights/en o /it.
// translationKey collega la versione inglese a quella italiana dello stesso articolo.
// sectors: id dei settori (src/data/sectors.ts); l'articolo compare nelle pagine di quei settori.
// service: id del prodotto a cui l'articolo appartiene (src/data/products.ts); l'articolo compare nella pagina di quel prodotto.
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
    service: z.enum(productIds).optional(),
    sectors: z.array(z.enum(sectorIds)).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { insights };
