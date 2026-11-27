import { defineCollection, z } from 'astro:content';

/**
 * 博客内容集合。
 * 文章放在 src/content/blog/<语言>/ 下，例如：
 *   src/content/blog/zh/hello-astro.md   -> 中文文章，URL: /blog/hello-astro/
 *   src/content/blog/en/hello-astro.md   -> 英文文章，URL: /en/blog/hello-astro/
 */
const blog = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    z.object({
      /** 文章标题 */
      title: z.string(),
      /** 摘要（列表页与 SEO 使用） */
      description: z.string(),
      /** 发布日期 */
      pubDate: z.coerce.date(),
      /** 更新日期（可选） */
      updatedDate: z.coerce.date().optional(),
      /** 封面图（可选，放 src/assets 或 public 下） */
      heroImage: image().optional(),
      /** 分类（一个，如：开发 / 生活 / 随笔） */
      category: z.string(),
      /** 标签（多个） */
      tags: z.array(z.string()).default([]),
      /** 草稿：true 时本地可见、构建发布时排除 */
      draft: z.boolean().default(false),
      /** 是否显示评论区 */
      comments: z.boolean().default(true),
    }),
});

export const collections = { blog };