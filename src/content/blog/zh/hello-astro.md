---
title: '欢迎来到我的博客'
description: '这是我的第一篇文章——介绍一下这个网站是怎么搭建的，以及如何用 Markdown 在这里发布文章。'
pubDate: 2026-11-25
category: '随笔'
tags: ['博客', '生活']
comments: true
---

你好！👋 欢迎来到我的个人博客。

这个站点用 [Astro](https://astro.build) 构建，托管在 [GitHub Pages](https://pages.github.com) 上，由 GitHub Actions 自动部署。

## 这里有什么

- ✍️ **文章**：技术笔记、生活随笔，都用 Markdown 书写
- 🏷️ **分类与标签**：方便按主题浏览
- 🔍 **全文搜索**：站内搜索，无外部服务
- 🌙 **深色模式**：跟随系统，也可手动切换
- 🌐 **中英双语**：中文为默认语言，英文在 `/en/` 下
- 📡 **RSS**：订阅文章更新

## 怎么发布一篇文章

在 `src/content/blog/<语言>/` 下新建一个 `.md` 文件即可，例如 `src/content/blog/zh/hello-astro.md`。

文件头部是 frontmatter（YAML 元信息），规范如下：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | ✅ | 文章标题 |
| `description` | ✅ | 摘要，用于列表页与 SEO |
| `pubDate` | ✅ | 发布日期，如 `2026-11-25` |
| `updatedDate` | ❌ | 更新日期 |
| `category` | ✅ | 分类（一个） |
| `tags` | ❌ | 标签（数组，可多个） |
| `draft` | ❌ | 草稿标记，`true` 时正式构建不发布 |
| `comments` | ❌ | 是否显示评论区，默认 `true` |

写完保存后 `git add`、`git commit`、`git push`，大约一分钟左右网站就会自动更新。

## 代码块示例

```ts
const greeting = 'Hello, GitHub Pages!';
console.log(greeting);
```

## 结语

这是一篇示例文章，把它删掉，或者直接改成你的第一篇正式内容吧。🎉