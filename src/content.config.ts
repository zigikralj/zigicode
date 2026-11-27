import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    theme: z.enum(['nebula', 'scribe', 'apex']),
    order: z.number(),
    role: z.string(),
    metrics: z.array(z.string()),
    liveUrl: z.url().optional(),
    repoUrl: z.url().optional(),
  }),
});

export const collections = { projects };
