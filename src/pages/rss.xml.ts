import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config';
import { slugFromId } from '../utils';

/**
 * RSS 订阅源：/rss.xml
 * 汇总全部语言的文章，按发布日期倒序。
 */
export async function GET(context: APIContext) {
  const posts = (
    await getCollection('blog', ({ data }) => !data.draft)
  ).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  return rss({
    title: siteConfig.name,
    description: siteConfig.description,
    site: context.site!,
    items: posts.map((post) => {
      const lang = post.id.split('/')[0];
      const link =
        lang === 'zh'
          ? `/blog/${slugFromId(post.id)}/`
          : `/${lang}/blog/${slugFromId(post.id)}/`;
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.pubDate,
        categories: [post.data.category, ...post.data.tags],
        link,
      };
    }),
    customData: '<language>zh-cn</language>',
  });
}