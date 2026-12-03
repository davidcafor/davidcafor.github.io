import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages user site: served from the domain root, so no `base` is needed.
export default defineConfig({
  site: 'https://davidcafor.github.io',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
