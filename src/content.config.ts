import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      /** Enquadramento da capa nos cortes (CSS object-position), ex.: "center 75%". */
      coverPosition: z.string().default('center'),
      /** Série a que o artigo pertence. Ele também precisa estar no roteiro (`items`) da série. */
      series: reference('series').optional(),
      draft: z.boolean().default(false),
    }),
});

const series = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/series' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      cover: image().optional(),
      /** Roteiro: a ordem aqui é a ordem de leitura. Sem `slug`, o artigo aparece como "em breve". */
      items: z
        .array(
          z.object({
            title: z.string(),
            level: z.enum(['S', 'S+', 'Staff']),
            summary: z.string().optional(),
            slug: z.string().optional(),
          }),
        )
        .min(1),
      draft: z.boolean().default(false),
    }),
});

const trilhas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/trilhas' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      order: z.number().int().min(1),
      cover: image().optional(),
      /** Etapas na ordem recomendada de estudo; omita `seriesId` quando a série ainda estiver planejada. */
      steps: z
        .array(
          z.object({
            title: z.string(),
            unlocks: z.string(),
            seriesId: z.string().optional(),
          }),
        )
        .min(1),
      draft: z.boolean().default(false),
    }),
});

export const collections = { blog, series, trilhas };
