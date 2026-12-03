// Old URLs kept as redirects while published app builds still open them.
// Hue9 (GameConstants.swift) opens these two from Settings; remove them once a build with the new URLs is live.
export const REDIRECTS: Record<string, string> = {
  'hue9-legal/privacy.html': '/hue9/privacy/',
  'hue9-legal/terms.html': '/hue9/terms/',
};
