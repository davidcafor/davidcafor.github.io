# davidcafor.github.io

Personal site built with [Astro](https://astro.build) and published to GitHub Pages.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run check    # type-check every page and content file
```

## Content (all Markdown)

- **About me (home page):** `src/content/about/{en,es}.md`. In the text, `[word](pill:id)` highlights a word that opens the card `pills.id` from the frontmatter.
- **Apps on the home page:** `src/content/apps/*.md`.
- **Blog:** `src/content/blog/*.md`. Posts with `sample: true` are placeholders; delete them when real posts exist. RSS at `/rss.xml`.
- **App sites:** `src/content/sites/<app>/<lang>/<page>.md`. The frontmatter holds the page's short texts and `path` (the exact URL it is served at); the body holds the long sections, one `##` per section.

## App sites

Every app lives under `/apps/<app>/`, with the site's top menu (home, apps, blog, EN/ES, theme) above the app's own design. Other languages go under `/apps/<app>/<lang>/`.

| App | Overview / support | Privacy | Terms | Languages |
| --- | --- | --- | --- | --- |
| Hue9 | `/apps/hue9/` | `/apps/hue9/privacy/` | `/apps/hue9/terms/` | en, es, de, fr, ja, zh-hans (+ `/apps/hue9/legal/`) |
| Oraia | `/apps/oraia/` | `/apps/oraia/privacy/` | `/apps/oraia/terms/` | en, es |
| Tomely | `/apps/tomely/` | `/apps/tomely/privacy/` | `/apps/tomely/terms/` | en, es |

Each app keeps its own look: templates in `src/components/sites/` (Oraia: `src/pages/apps/oraia/`), styles in `src/styles/sites-*.css`, loaded with `?url` so they never leak into other pages. The top menu is `src/components/sites/AppBar.astro`.

Old URLs of the published apps keep working as redirects: every Hue9 and Oraia page's previous address without `apps/` (`/hue9/privacy/`, `/oraia/`…) and the list in `src/data/sites/redirects.ts` (`/hue9-legal/privacy.html`, `/hue9-accessibility/`, `/oraia-legal/…`), which the apps and App Store Connect link to. Tomely is new and only has its `/apps/tomely/` URLs.

## Other

- `/map` shows the countries where the apps have sold. `scripts/fetch-sales.mjs` refreshes `src/data/sales.json` from RevenueCat before each build, using the `REVENUECAT_API_KEY` and `REVENUECAT_PROJECT_ID` Actions secrets.
- Every push to `main` deploys through `.github/workflows/deploy.yml`, which also runs daily to refresh the map.
- The previous version of the site is kept on the `legacy-site` branch.
