import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(), // H1 visible
    metaTitle: z.string(),
    description: z.string(), // meta description
    date: z.coerce.date(),
    keyword: z.string(),
    excerpt: z.string(),
    cta: z.enum(['general', 'corporativo', 'finDeAno', 'rock', 'boda', 'urgente', 'bogota']).default('general'),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { blog };
