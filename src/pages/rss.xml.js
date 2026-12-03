import rss from '@astrojs/rss';
import { site as me } from '../data/site';
import { getPosts, postSlug } from '../lib/posts';

export async function GET(context) {
  const posts = await getPosts('en');
  return rss({
    title: `${me.handle} · Blog`,
    description: 'Notes on building small apps.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: post.data.tags,
      link: `/blog/${postSlug(post.id)}/`,
    })),
  });
}
