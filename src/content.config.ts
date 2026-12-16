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
      /** schema.org applicationSubCategory, e.g. the App Store genre. */
      subcategory: z.string().optional(),
      /** Spanish versions of the short texts. */
      es: z.object({ tagline: z.string(), pricing: z.string().optional() }).optional(),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    /** Picture for link previews (X, YouTube community posts, chat apps). */
    image: image().optional(),
    imageAlt: z.string().optional(),
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Placeholder post for the first draft of the site. Delete the file when real posts exist. */
    sample: z.boolean().default(false),
  }),
});

// Pages of each app's site under /apps/<app>/: the overview (home.md), privacy.md and terms.md,
// one file per language in src/content/sites/<app>/<lang>/. `path` is the URL it is served at.
// The body is plain Markdown, one "##" per section.
const item = z.object({ t: z.string(), d: z.string() });
const sites = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/sites' }),
  schema: ({ image }) =>
    z.object({
      app: z.enum(['hue9', 'oraia', 'readmode']),
      lang: z.string(),
      page: z.enum(['home', 'privacy', 'terms']),
      path: z.string(),
      title: z.string(),
      description: z.string(),
      /** Not linked anywhere and kept out of search engines (an app that is still secret). */
      hidden: z.boolean().default(false),
      // Overview
      tagline: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      facts: z.array(item).default([]),
      // Privacy and terms
      heading: z.string().optional(),
      lead: z.string().optional(),
      intro: z.string().optional(),
      summary: z.array(item).default([]),
      notice: z.string().optional(),
    }),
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
