import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_TITLE, SITE_DESC } from '../consts';

export async function GET(context) {
  const posts = (await getCollection('posts')).sort((a, b) => b.data.date.localeCompare(a.data.date));
  return rss({
    title: SITE_TITLE,
    description: SITE_DESC,
    site: context.site,
    customData: '<language>ja</language>',
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: new Date(`${p.data.date}T21:00:00+09:00`),
      description: p.data.summary,
      link: `${import.meta.env.BASE_URL}/posts/${p.id}/`,
      categories: p.data.tags,
    })),
  });
}
