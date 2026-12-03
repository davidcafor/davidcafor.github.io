// TEMPORARY: old URLs that now redirect to the new pages, so App Store Connect and published
// app builds keep working while the links are updated. Delete an entry (or this whole list)
// once nothing links to it. Keys are paths without the leading slash; ?lang= is passed on.
export const REDIRECTS: Record<string, string> = {
  // Hue9 (the shipped build opens privacy.html and terms.html from Settings)
  'hue9-legal/privacy.html': '/hue9/privacy/',
  'hue9-legal/terms.html': '/hue9/terms/',
  'hue9-legal/index.html': '/hue9/legal/',
  'hue9-accessibility': '/hue9/',
  // Oraia
  'oraia-legal/index.html': '/oraia/',
  'oraia-legal/index-es.html': '/oraia/es/',
  'oraia-legal/privacy.html': '/oraia/privacy/',
  'oraia-legal/privacy-es.html': '/oraia/es/privacy/',
  'oraia-legal/terms.html': '/oraia/terms/',
  'oraia-legal/terms-es.html': '/oraia/es/terms/',
  // Rolo
  'rolo-legal/index.html': '/rolo/',
  'rolo-legal/index-es.html': '/rolo/es/',
  'rolo-legal/privacy.html': '/rolo/privacy/',
  'rolo-legal/privacy-es.html': '/rolo/es/privacy/',
  'rolo-legal/terms.html': '/rolo/terms/',
  'rolo-legal/terms-es.html': '/rolo/es/terms/',
  // Oruvi
  'oruvi-legal/index.html': '/oruvi/',
  'oruvi-legal/index-es.html': '/oruvi/es/',
  'oruvi-legal/privacy.html': '/oruvi/privacy/',
  'oruvi-legal/privacy-es.html': '/oruvi/es/privacy/',
};
