// Old URLs that the apps, App Store Connect or earlier versions of the site link to. Each one is
// a small page that sends the visitor on to the page's new home under /apps/<app>/.
// Keys are paths without the leading slash; ?lang= and #anchors are passed on.
//
// Besides this list, every Hue9 and Oraia page also answers at its previous address without
// "apps/" (/hue9/privacy/ → /apps/hue9/privacy/, /oraia/ → /apps/oraia/): see
// src/pages/[...path].astro. Delete entries once nothing links to them.
export const REDIRECTS: Record<string, string> = {
  // Hue9 (the shipped build opens privacy.html and terms.html from Settings)
  'hue9-legal/privacy.html': '/apps/hue9/privacy/',
  'hue9-legal/terms.html': '/apps/hue9/terms/',
  'hue9-legal/index.html': '/apps/hue9/',
  'hue9-accessibility': '/apps/hue9/',
  ...Object.fromEntries(['', 'es/'].map((l) => [`hue9/${l}legal`, `/apps/hue9/${l}`])),
  // Tomely: the addresses App Store Connect has for it (still secret, so these pages are noindex)
  tomely: '/apps/tomely/',
  'tomely/privacy': '/apps/tomely/privacy/',
  'tomely/terms': '/apps/tomely/terms/',
  'tomely/es': '/apps/tomely/es/',
  'tomely/es/privacy': '/apps/tomely/es/privacy/',
  'tomely/es/terms': '/apps/tomely/es/terms/',
  // Oraia
  'oraia-legal/index.html': '/apps/oraia/',
  'oraia-legal/index-es.html': '/apps/oraia/es/',
  'oraia-legal/privacy.html': '/apps/oraia/privacy/',
  'oraia-legal/privacy-es.html': '/apps/oraia/es/privacy/',
  'oraia-legal/terms.html': '/apps/oraia/terms/',
  'oraia-legal/terms-es.html': '/apps/oraia/es/terms/',
};
