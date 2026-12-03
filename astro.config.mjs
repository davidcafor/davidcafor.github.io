import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import htmlFiles from './src/integrations/html-files.mjs';

// GitHub Pages user site: served from the domain root, so no `base` is needed.
export default defineConfig({
  site: 'https://davidcafor.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    // Rolo and Oruvi are not announced yet, and redirects are not pages.
    sitemap({ filter: (page) => !/\/(rolo|oruvi|hue9-legal|hue9-accessibility|oraia-legal|rolo-legal|oruvi-legal)\//.test(page) }),
    htmlFiles(),
  ],
});
