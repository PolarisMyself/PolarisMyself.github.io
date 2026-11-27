import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { slugFromId } from '../utils';

/**
 * 全文搜索索引：/search.json
 * 构建时生成全站文章索引（标题 / 分类 / 标签 / 正文摘要），
 * 由 /search 页面在前端本地检索，无任何外部服务依赖。
 */
interface SearchEntry {
  lang: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  date: string;
  url: string;
  content: string;
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ') // 代码块
    .replace(/`[^`]*`/g, ' ') // 行内代码
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1') // 链接/图片
    .replace(/[#>*_~|]/g, ' ') // 标记符号
    .replace(/\s+/g, ' ')
    .trim();
}

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog', ({ data }) => !data.draft);

  const entries: SearchEntry[] = posts.map((post) => {
    const [lang] = post.id.split('/');
    return {
      lang,
      title: post.data.title,
      description: post.data.description,
      category: post.data.category,
      tags: post.data.tags,
      date: post.data.pubDate.toISOString(),
      url: lang === 'zh' ? `/blog/${slugFromId(post.id)}/` : `/${lang}/blog/${slugFromId(post.id)}/`,
      content: stripMarkdown(post.body).slice(0, 4000),
    };
  });

  return new Response(JSON.stringify(entries), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};