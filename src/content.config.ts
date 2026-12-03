// Content collections: apps (home gallery) and blog posts, both in Markdown.
// Astro 6+ reads collections from this file (the old src/content/config.ts is no longer supported).
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const apps = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/apps' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      icon: image().optional(),
      appStoreUrl: z.string().url().nullable().optional(),
      platform: z.string().optional(),
      pricing: z.string().optional(),
      order: z.number().default(99),
      featured: z.boolean().default(false),
      /** App with its own site already (e.g. /hue9): the card links there, and no /apps/[slug] page is built. */
      site: z.string().optional(),
      /** Existing privacy URL the app links to. Must never change. */
      privacyUrl: z.string().optional(),
      /** Inline policy, used to build /apps/[slug]/privacy for apps without their own site. */
      privacyPolicy: z.string().optional(),
      /** Shown as "Secret app": no name, icon or links on the page. */
      secret: z.boolean().default(false),
      category: z.string().default('GameApplication'),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Placeholder post for the first draft of the site. Delete the file when real posts exist. */
    sample: z.boolean().default(false),
  }),
});

export const collections = { apps, blog };
