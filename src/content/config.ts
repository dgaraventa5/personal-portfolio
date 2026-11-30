import { defineCollection, z, type SchemaContext } from 'astro:content';

const cover = ({ image }: SchemaContext) => ({
  cover: image().optional(),
  coverAlt: z.string().optional(),
});

const coverNeedsAlt = (data: { cover?: unknown; coverAlt?: string }) => !data.cover || Boolean(data.coverAlt?.trim());
const coverAltMessage = { message: '`coverAlt` is required when `cover` is set.', path: ['coverAlt'] };

const posts = defineCollection({
  type: 'content',
  schema: (ctx) =>
    z
      .object({
        title: z.string(),
        date: z.coerce.date(),
        summary: z.string(),
        tags: z.array(z.string()).default([]),
        ...cover(ctx),
        draft: z.boolean().default(false),
      })
      .refine(coverNeedsAlt, coverAltMessage),
});

const projects = defineCollection({
  type: 'content',
  schema: (ctx) =>
    z
      .object({
        title: z.string(),
        date: z.string(),
        summary: z.string(),
        tags: z.array(z.string()).default([]),
        ...cover(ctx),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
        link: z.string().optional(),
      })
      .refine(coverNeedsAlt, coverAltMessage),
});

export const collections = { posts, projects };
