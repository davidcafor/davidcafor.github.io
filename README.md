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
- **App pages:** `src/content/sites/<app>/<lang>/<page>.md`. The frontmatter holds the short texts and `path` (the exact URL it is served at); the body is plain Markdown.

## App sites

Every public app has a page at `/apps/<app>/` with the same menu, width and look as the rest of the site: what the app is, how it was made, what it uses, an image and a support button. Privacy policy and terms sit at `/apps/<app>/privacy/` and `/apps/<app>/terms/`, other languages under `/apps/<app>/<lang>/`.

| App | Overview | Privacy and terms |
| --- | --- | --- |
| Hue9 | en, es | en, es, de, fr, ja, zh-hans |
| Oraia | en, es | en, es |
| Tomely (secret) | none | en, es, hidden from the site and search engines |

- Texts: `src/content/sites/<app>/<lang>/{home,privacy,terms}.md`. Images: `src/assets/sites/`.
- Template: `src/views/AppPage.astro`. Labels in other languages: `src/i18n/apps.ts`.
- Old URLs of the published apps keep working as redirects: every Hue9 and Oraia page's previous address without `apps/` (`/hue9/privacy/`, `/oraia/`…) and the list in `src/data/sites/redirects.ts` (`/hue9-legal/privacy.html`, `/hue9-accessibility/`, `/oraia-legal/…`), which the apps and App Store Connect link to.

## Other

- `/map` shows the countries where the apps have sold. `scripts/fetch-sales.mjs` refreshes `src/data/sales.json` from RevenueCat before each build, using the `REVENUECAT_API_KEY` and `REVENUECAT_PROJECT_ID` Actions secrets.
- Every push to `main` deploys through `.github/workflows/deploy.yml`, which also runs daily to refresh the map.
- The previous version of the site is kept on the `legacy-site` branch.
