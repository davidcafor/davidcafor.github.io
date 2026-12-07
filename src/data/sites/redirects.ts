// Old URLs that the apps, App Store Connect or earlier versions of the site link to. Each one is
// a small page that sends the visitor on to the page's new home under /apps/<app>/.
// Keys are paths without the leading slash; ?lang= and #anchors are passed on.
//
// Besides this list, every app page also answers at its previous address without "apps/"
// (/hue9/privacy/ → /apps/hue9/privacy/, /oraia/ → /apps/oraia/, /tomely/terms/ → …): see
// src/pages/[...path].astro. Delete entries once nothing links to them.
export const REDIRECTS: Record<string, string> = {
  // Hue9 (the shipped build opens privacy.html and terms.html from Settings)
  'hue9-legal/privacy.html': '/apps/hue9/privacy/',
  'hue9-legal/terms.html': '/apps/hue9/terms/',
  'hue9-legal/index.html': '/apps/hue9/legal/',
  'hue9-accessibility': '/apps/hue9/',
  // Oraia
  'oraia-legal/index.html': '/apps/oraia/',
  'oraia-legal/index-es.html': '/apps/oraia/es/',
  'oraia-legal/privacy.html': '/apps/oraia/privacy/',
  'oraia-legal/privacy-es.html': '/apps/oraia/es/privacy/',
  'oraia-legal/terms.html': '/apps/oraia/terms/',
  'oraia-legal/terms-es.html': '/apps/oraia/es/terms/',
  // Tomely (first legal pages, December 2026)
  'tomely-legal/index.html': '/apps/tomely/',
  'tomely-legal/index-es.html': '/apps/tomely/es/',
  'tomely-legal/privacy.html': '/apps/tomely/privacy/',
  'tomely-legal/privacy-es.html': '/apps/tomely/es/privacy/',
  'tomely-legal/terms.html': '/apps/tomely/terms/',
  'tomely-legal/terms-es.html': '/apps/tomely/es/terms/',
};
