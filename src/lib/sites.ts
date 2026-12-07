import type { CollectionEntry } from 'astro:content';

export type SitePage = CollectionEntry<'sites'>;

/** Root-relative URL of a site page: "apps/hue9" → "/apps/hue9/", "hue9-legal/privacy.html" → "/hue9-legal/privacy.html". */
export const urlOf = (path: string) => (path.endsWith('.html') ? `/${path}` : `/${path}/`.replace(/\/+$/, '/'));
