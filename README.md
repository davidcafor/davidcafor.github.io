# davidcafor.github.io

Personal site built with [Astro](https://astro.build) and published to GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Content (all Markdown)

- **Apps on the home page:** `src/content/apps/*.md`.
- **Blog:** `src/content/blog/*.md`. Posts with `sample: true` are placeholders; delete them when real posts exist. RSS at `/rss.xml`.
- **App sites:** `src/content/sites/<app>/<lang>/<page>.md`. The frontmatter holds the page's short texts and `path` (the exact URL it is served at); the body holds the long sections, one `##` per section.

## App site URLs

Every app follows the same pattern, with other languages under `/<app>/<lang>/`:

| App | Overview / support | Privacy | Terms | Other |
| --- | --- | --- | --- | --- |
| Hue9 | `/hue9/` | `/hue9/privacy/` | `/hue9/terms/` | `/hue9/legal/` (de, es, fr, ja, zh-hans) |
| Oraia | `/oraia/` | `/oraia/privacy/` | `/oraia/terms/` | es |
| Rolo | `/rolo/` | `/rolo/privacy/` | `/rolo/terms/` | es |
| Oruvi | `/oruvi/` | `/oruvi/privacy/` | (Apple EULA) | es |

Each site keeps its own design: templates in `src/components/sites/` (Oraia: `src/pages/oraia/`), styles in `src/styles/sites-*.css`. Old URLs (`/hue9-legal`, `/hue9-accessibility`, `/oraia-legal`, `/rolo-legal`, `/oruvi-legal`) temporarily redirect to the new ones; the list is in `src/data/sites/redirects.ts`. Delete entries once nothing links to them.

## Other

- `/map` shows the countries where the apps have sold. `scripts/fetch-sales.mjs` refreshes `src/data/sales.json` from RevenueCat before each build, using the `REVENUECAT_API_KEY` and `REVENUECAT_PROJECT_ID` Actions secrets.
- Every push to `main` deploys through `.github/workflows/deploy.yml`, which also runs daily to refresh the map.
- The previous version of the site is kept on the `legacy-site` branch.
