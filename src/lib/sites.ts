import { getCollection, type CollectionEntry } from 'astro:content';

export type SitePage = CollectionEntry<'sites'>;

/** Root-relative URL of a site page: "apps/hue9" → "/apps/hue9/", "hue9-legal/privacy.html" → "/hue9-legal/privacy.html". */
export const urlOf = (path: string) => (path.endsWith('.html') ? `/${path}` : `/${path}/`.replace(/\/+$/, '/'));

/** Every language version of one page (same app and page), in the order of `langs`. */
export async function translationsOf(entry: SitePage, langs: string[]) {
  const all = await getCollection('sites', ({ data }) => data.app === entry.data.app && data.page === entry.data.page);
  return langs.map((code) => all.find((e) => e.data.lang === code)).filter((e): e is SitePage => !!e);
}

/** URL of another page of the same app in the same language, e.g. hrefTo(entry, 'privacy'). */
export async function hrefTo(entry: SitePage, page: string) {
  const [hit] = await getCollection('sites', ({ data }) => data.app === entry.data.app && data.page === page && data.lang === entry.data.lang);
  return hit ? urlOf(hit.data.path) : '#';
}

/** Splits rendered Markdown into the text before the first "##" and one section per "##". */
export function sectionsOf(entry: SitePage) {
  const html = entry.rendered?.html ?? '';
  const parts = html.split(/(?=<h2[\s>])/);
  const intro = parts[0].startsWith('<h2') ? '' : parts.shift()!;
  const sections = parts.map((part) => {
    const m = part.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/)!;
    return { title: m[1], html: part.slice(m[0].length).trim() };
  });
  return { intro: intro.trim(), sections };
}
