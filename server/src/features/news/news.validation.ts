import { z } from 'zod';

import { defaultNewsParams } from './news.constants.js';

const newsCategories = [
  'general',
  'business',
  'entertainment',
  'health',
  'science',
  'sports',
  'technology',
] as const;

export const newsQuerySchema = z
  .object({
    q: z.string().optional(),
    query: z.string().optional(),
    page: z.coerce.number().int().min(1).default(defaultNewsParams.page),
    pageSize: z.coerce
      .number()
      .int()
      .min(1)
      .max(100)
      .default(defaultNewsParams.pageSize),
    category: z.enum(newsCategories).default(defaultNewsParams.category),
    country: z
      .string()
      .regex(/^[a-z]{2}$/i, 'Country must be a two-letter code.')
      .default(defaultNewsParams.country),
  })
  .transform(({ q, query, country, ...params }) => ({
    ...params,
    query: (q ?? query ?? '').trim(),
    country: country.toLowerCase(),
  }));

export type NewsQueryParams = z.infer<typeof newsQuerySchema>;
