import { getCollection } from 'astro:content';

/** Published posts, newest first. Drafts are left out of production builds. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Public apps first by order, secret apps last. */
export async function getApps() {
  const apps = await getCollection('apps');
  return apps.sort((a, b) => Number(a.data.secret) - Number(b.data.secret) || a.data.order - b.data.order);
}

export const formatDate = (d: Date, style: 'short' | 'long' = 'short') =>
  d.toLocaleDateString('en-GB', style === 'short' ? { day: '2-digit', month: 'short', year: 'numeric' } : { dateStyle: 'long' });
