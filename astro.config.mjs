import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import htmlFiles from './src/integrations/html-files.mjs';
import { readdirSync, readFileSync } from 'node:fs';

// Sample blog posts (frontmatter `sample: true`) are placeholders: kept out of search engines.
const blogDir = new URL('./src/content/blog/', import.meta.url);
const samplePosts = new Set(
  readdirSync(blogDir, { recursive: true })
    .filter((f) => String(f).endsWith('.md'))
    .filter((f) => /^sample:\s*true\s*$/m.test(readFileSync(new URL(String(f), blogDir), 'utf8')))
    .map((f) => String(f).replace(/^.*[\\/]/, '').replace(/\.md$/, '')),
);
const isSamplePost = (page) => {
  const m = page.match(/\/blog\/([^/]+)\/$/);
  return !!m && samplePosts.has(m[1]);
};

// GitHub Pages user site: served from the domain root, so no `base` is needed.
export default defineConfig({
  site: 'https://davidcafor.com',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    // Only real pages: the app sites live under /apps/, everything else at the root is a page
    // of the portfolio or a redirect from an old URL (src/data/sites/redirects.ts).
    sitemap({
      filter: (page) =>
        !/^https:\/\/[^/]+\/(hue9|oraia|tomely|hue9-legal|hue9-accessibility|oraia-legal|apps\/tomely)(\/|$)/.test(page) && !isSamplePost(page),
    }),
    htmlFiles(),
  ],
});
