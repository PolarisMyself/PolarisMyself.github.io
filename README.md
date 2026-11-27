# PolarisMyself.github.io

我的个人博客：基于 [Astro](https://astro.build) 构建，托管于 GitHub Pages，push 后由 GitHub Actions 自动构建部署。

## ✨ 特性

- ✍️ Markdown 写作（内容集合 + frontmatter 校验）
- 🏷️ 分类与标签归档
- 🔍 站内全文搜索（构建时生成索引，无外部服务）
- 🌙 深色 / 亮色双主题（跟随系统 + 手动切换）
- 🌐 中英双语（中文默认无前缀，英文带 `/en/`）
- 📡 RSS 订阅（`/rss.xml`）
- 💬 giscus 评论（可选，基于 GitHub Discussions）
- 🔎 SEO：sitemap、canonical、Open Graph、robots.txt、404 页

## 🚀 快速开始

环境要求：Node.js ≥ 20，[pnpm](https://pnpm.io) 9+

```bash
# 安装依赖
pnpm install

# 本地开发（默认 http://localhost:4321）
pnpm dev

# 类型检查
pnpm check

# 生产构建（输出到 dist/）
pnpm build

# 本地预览构建产物
pnpm preview
```

## 📁 目录结构

```text
.
├── .github/workflows/deploy.yml   # GitHub Actions：自动构建 + 部署
├── public/                        # 静态资源（favicon.svg、robots.txt）
├── astro.config.mjs               # Astro 配置（site、sitemap）
├── src/
│   ├── config.ts                  # ⭐ 站点全局配置（改这里）
│   ├── i18n/ui.ts                 # 界面文案中英文字典
│   ├── utils.ts                   # 工具函数（本地化 URL、日期、标签转义等）
│   ├── styles/global.css          # 全局样式（含双主题 CSS 变量）
│   ├── content/
│   │   ├── config.ts              # 文章 frontmatter 的 schema 校验
│   │   └── blog/
│   │       ├── zh/                # 中文文章 → /blog/<slug>/
│   │       └── en/                # 英文文章 → /en/blog/<slug>/
│   ├── layouts/                   # BaseLayout / PostLayout
│   ├── components/                # Header、PostCard、SearchBox、Giscus…
│   └── pages/                     # 页面路由：中文在根路径，英文镜像在 en/ 下
```

### 关于多语言（重要）

多语言采用**目录结构**方案（静态站最稳妥、不依赖运行时重定向）：

| 语言 | 页面目录 | URL 示例 |
| --- | --- | --- |
| 中文（默认语言） | `src/pages/`（根路径） | `/`、`/blog/`、`/about/` |
| English | `src/pages/en/` | `/en/`、`/en/blog/`、`/en/about/` |

新增页面时，记得同时维护根路径与 `en/` 两份（内容组件可复用）。

## ✍️ 写文章

在 `src/content/blog/<zh|en>/` 下新建 Markdown 文件，文件名即 slug（URL 路径）。

文件开头是 frontmatter（YAML）：

```yaml
---
title: '文章标题'
description: '摘要，用于列表页与 SEO'
pubDate: 2026-11-27
updatedDate: 2026-12-01   # 可选
category: '开发'           # 一个分类
tags: ['Astro', 'GitHub Pages']  # 多个标签
draft: false              # true = 草稿，正式构建不发布
comments: true            # 是否显示评论区
---
```

> 注意：frontmatter 字段缺失或类型错误时 `pnpm check` / `pnpm build` 会直接报错，这是刻意为之——保证内容结构规范。

## ☁️ 部署到 GitHub Pages

1. 仓库名字必须是 **`PolarisMyself.github.io`**（与你 GitHub 用户名完全一致），仓库为 **Public**
2. 把代码推送到仓库的 `main` 分支：

   ```bash
   git init
   git add .
   git commit -m "init: Astro blog scaffold"
   git remote add origin git@github.com:PolarisMyself/PolarisMyself.github.io.git
   git push -u origin main
   ```

3. 仓库 **Settings → Pages → Build and deployment**：
   - **Source** 选择 **`GitHub Actions`**（注意：不是分支部署）
4. 首次推送后去 **Actions** 标签页等构建完成（约 1 分钟），访问
   `https://polarismyself.github.io` 验证

之后每次 `git push` 都会自动构建发布，无需手动操作。

## 💬 配置评论区（giscus）

giscus 基于 GitHub Discussions，免费、无需自建后端：

1. 打开仓库 **Settings → General**，勾选 **Discussions**（启用 Discussions）
2. 进入仓库 Discussions，新建分类（或使用默认 `Announcements`）
3. 打开 <https://giscus.app>，填入 `PolarisMyself/PolarisMyself.github.io`，按页面提示配置
4. 把得到的 `repo-id` 与 `category-id` 填入 `src/config.ts` 的 `giscus` 配置：

   ```ts
   giscus: {
     enabled: true,
     repo: 'PolarisMyself/PolarisMyself.github.io',
     repoId: 'R_kg...',
     category: 'Announcements',
     categoryId: 'DIC_...',
   }
   ```

5. 提交推送，文章页底部即会显示评论区

## 🌐 自定义域名（可选）

1. 在仓库根目录新建 `CNAME` 文件，内容为你的域名，如 `blog.example.com`
2. 去域名服务商处添加 DNS 记录：`CNAME blog.example.com → polarismyself.github.io`
3. 修改 `astro.config.mjs` 中 `site` 与 `src/config.ts` 中 `site` 为新域名
4. 重新构建部署，等待 HTTPS 证书自动签发

## ⚙️ 常见问题

**Q：构建时提示 frontmatter 校验失败？**
A：按报错信息检查文章的 `title/description/pubDate/category` 是否齐全、类型是否正确。

**Q：改完代码网站没有更新？**
A：确认推送到了 `main` 分支，且仓库 Pages 的 Source 是 **GitHub Actions**；可在 Actions 标签页查看构建日志。

**Q：`/zh/` 前缀的链接是 404？**
A：中文是默认语言，页面统一放在根路径（如 `/blog/`）；英文在 `/en/` 下。不存在 `/zh/` 前缀，属正常设计。

**Q：文章页想放封面图？**
A：在 frontmatter 加 `heroImage` 字段（图片放 `src/assets/`），并在文章页模板中渲染即可。

## 📄 License

MIT（内容与代码版权归作者所有，署名转载）。