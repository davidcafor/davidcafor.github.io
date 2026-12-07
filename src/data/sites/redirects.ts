// Old URLs that the apps, App Store Connect or earlier versions of the site link to. Each one is
// a small page that sends the visitor on to the page's new home under /apps/<app>/.
// Keys are paths without the leading slash; ?lang= and #anchors are passed on.
//
// Besides this list, every Hue9 and Oraia page also answers at its previous address without
// "apps/" (/hue9/privacy/ → /apps/hue9/privacy/, /oraia/ → /apps/oraia/): see
// src/pages/[...path].astro. Tomely has no old URLs. Delete entries once nothing links to them.
export const REDIRECTS: Record<string, string> = {
  // Hue9 (the shipped build opens privacy.html and terms.html from Settings)
  'hue9-legal/privacy.html': '/apps/hue9/privacy/',
  'hue9-legal/terms.html': '/apps/hue9/terms/',
  'hue9-legal/index.html': '/apps/hue9/',
  'hue9-accessibility': '/apps/hue9/',
  // Hue9 had its overview and legal pages in six languages; only English and Spanish are left,
  // so the other languages (and the old "legal" hubs) go to the English or Spanish page.
  ...Object.fromEntries(
    ['de', 'fr', 'ja', 'zh-hans'].flatMap((l) => [
      [`hue9/${l}`, '/apps/hue9/'],
      [`apps/hue9/${l}/privacy`, '/apps/hue9/privacy/'],
      [`apps/hue9/${l}/terms`, '/apps/hue9/terms/'],
      [`hue9/${l}/privacy`, '/apps/hue9/privacy/'],
      [`hue9/${l}/terms`, '/apps/hue9/terms/'],
      [`hue9/${l}/legal`, '/apps/hue9/'],
    ]),
  ),
  ...Object.fromEntries(['', 'es/'].map((l) => [`hue9/${l}legal`, `/apps/hue9/${l}`])),
  // Oraia
  'oraia-legal/index.html': '/apps/oraia/',
  'oraia-legal/index-es.html': '/apps/oraia/es/',
  'oraia-legal/privacy.html': '/apps/oraia/privacy/',
  'oraia-legal/privacy-es.html': '/apps/oraia/es/privacy/',
  'oraia-legal/terms.html': '/apps/oraia/terms/',
  'oraia-legal/terms-es.html': '/apps/oraia/es/terms/',
};
