import { z } from 'zod';

const isHttpUrl = (value: string) => {
  try {
    const protocol = new URL(value).protocol;
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
};

const httpUrlSchema = z
  .string()
  .max(2048)
  .url()
  .refine(isHttpUrl, 'URL must use HTTP or HTTPS.');

const nullableText = (maxLength: number) =>
  z.string().max(maxLength).nullable().optional();

export const savedStorySchema = z
  .object({
    source: z
      .object({
        name: nullableText(200),
      })
      .strict()
      .optional(),
    author: nullableText(500),
    title: z.string().trim().min(1).max(1000),
    description: nullableText(10000),
    url: httpUrlSchema,
    urlToImage: z
      .union([httpUrlSchema, z.literal('')])
      .nullable()
      .optional(),
    publishedAt: z
      .string()
      .refine((value) => !Number.isNaN(Date.parse(value)), 'Invalid date.'),
  })
  .strict()
  .transform((story) => ({
    source: {
      name: story.source?.name ?? '',
    },
    author: story.author ?? '',
    title: story.title,
    description: story.description ?? '',
    url: story.url,
    urlToImage: story.urlToImage ?? '',
    publishedAt: new Date(story.publishedAt),
  }));

export type SavedStoryInput = z.output<typeof savedStorySchema>;
