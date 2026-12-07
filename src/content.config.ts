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
      appStoreUrl: z.url().nullable().optional(),
      platform: z.string().optional(),
      pricing: z.string().optional(),
      order: z.number().default(99),
      featured: z.boolean().default(false),
      /** Shown as "Secret app": no name, icon or links on the page. */
      secret: z.boolean().default(false),
      /** For a secret app with an icon: what hides it. */
      cover: z.enum(['fog']).optional(),
      category: z.string().default('GameApplication'),
      /** Spanish versions of the short texts. */
      es: z.object({ tagline: z.string(), pricing: z.string().optional() }).optional(),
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

// Pages of each app's own site under /apps/<app>/ (Hue9, Oraia, Tomely).
// One Markdown file per page and language: `path` is the exact URL it is served at, the
// frontmatter holds the page's short texts and the body holds long sections (## per section).
const sites = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sites' }),
  schema: z
    .object({
      app: z.enum(['hue9', 'oraia', 'tomely']),
      kind: z.string(),
      lang: z.string(),
      /** Same value in every language of a page, to link translations. */
      page: z.string(),
      /** URL path without leading slash; a path ending in .html is written as that file. */
      path: z.string(),
      title: z.string(),
      description: z.string(),
    })
    .passthrough(),
});

// The "about me" text on the home page, one file per language (en.md, es.md). In the body,
// [word](pill:id) marks a highlighted word that opens the card `pills.<id>` from the frontmatter.
const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
  schema: z.object({
    closing: z.string(),
    pills: z.record(
      z.string(),
      z.object({ title: z.string(), text: z.string(), href: z.string().optional(), hrefLabel: z.string().optional() }),
    ),
  }),
});

export const collections = { apps, blog, sites, about };
