import { getCollection } from 'astro:content';
import type { Lang } from '../i18n/ui';

/** Slug of a post: its file name without the language folder (en/hello -> hello). */
export const postSlug = (id: string) => id.split('/').slice(1).join('/');
export const postLang = (id: string): Lang => (id.startsWith('es/') ? 'es' : 'en');

/** Published posts in one language, newest first. Drafts are left out of production builds. */
export async function getPosts(lang: Lang = 'en') {
  const posts = await getCollection('blog', ({ id, data }) => id.startsWith(`${lang}/`) && (import.meta.env.DEV || !data.draft));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Public apps first by order, secret apps last. */
export async function getApps() {
  const apps = await getCollection('apps');
  return apps.sort((a, b) => Number(a.data.secret) - Number(b.data.secret) || a.data.order - b.data.order);
}

export const formatDate = (d: Date, style: 'short' | 'long' = 'short', lang: Lang = 'en') =>
  d.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', style === 'short' ? { day: '2-digit', month: 'short', year: 'numeric' } : { dateStyle: 'long' });
