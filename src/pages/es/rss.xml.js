import rss from '@astrojs/rss';
import { site as me } from '../../data/site';
import { getPosts, postSlug } from '../../lib/posts';

export async function GET(context) {
  const posts = await getPosts('es');
  return rss({
    title: `${me.handle} · Blog`,
    description: 'Notas sobre cómo hacer apps pequeñas.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: `/es/blog/${postSlug(post.id)}/`,
    })),
  });
}
