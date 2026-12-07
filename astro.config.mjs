import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import htmlFiles from './src/integrations/html-files.mjs';

// GitHub Pages user site: served from the domain root, so no `base` is needed.
export default defineConfig({
  site: 'https://davidcafor.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    // Only real pages: the app sites live under /apps/, everything else at the root is a page
    // of the portfolio or a redirect from an old URL (src/data/sites/redirects.ts).
    sitemap({ filter: (page) => !/^https:\/\/[^/]+\/(hue9|oraia|tomely|hue9-legal|hue9-accessibility|oraia-legal|tomely-legal)(\/|$)/.test(page) }),
    htmlFiles(),
  ],
});
