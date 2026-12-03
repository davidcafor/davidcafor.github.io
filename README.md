# davidcafor.github.io

Personal site built with [Astro](https://astro.build) and published to GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

- Apps on the home page: one Markdown file each in `src/content/apps/` (schema in `src/content.config.ts`). Apps with their own site (`site:`) link there; others get `/apps/<slug>` and `/apps/<slug>/privacy`.
- Blog posts: Markdown files in `src/content/blog/`. Posts with `sample: true` are placeholders; delete them when real posts exist. RSS at `/rss.xml`, sitemap at `/sitemap-index.xml`.
- Name, bio and contact links live in `src/data/site.ts`.
- The app sites (`/hue9`, `/oraia`) and `/map` keep their previous look through `src/layouts/LegacyBase.astro` and `src/styles/legacy.css`. Don't restyle them by accident.
- `public/` is copied as-is. The app legal and support pages (`hue9-legal`, `hue9-accessibility`, `oruvi-legal`, `rolo-legal`) live there so their URLs stay the same.
- `/map` shows the countries where the apps have sold. `scripts/fetch-sales.mjs` refreshes `src/data/sales.json` from RevenueCat before each build, using the `REVENUECAT_API_KEY` and `REVENUECAT_PROJECT_ID` Actions secrets. Without them the committed sample data is used.
- Every push to `main` deploys through `.github/workflows/deploy.yml`, and it also runs daily to refresh the map.

The previous version of the site is kept on the `legacy-site` branch.
