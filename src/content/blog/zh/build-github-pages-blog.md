---
title: '用 Astro 搭建 GitHub Pages 博客：完整流程'
description: '从零到一搭建一个「源码入库、自动部署、Markdown 写作」的个人博客：选型、目录结构、CI 与写作工作流。'
pubDate: 2026-11-27
category: '开发'
tags: ['Astro', 'GitHub Pages', 'CI/CD']
comments: true
---

这篇文章记录本博客的搭建方案，给同样想拥有一个「规范的个人博客」的朋友参考。

## 为什么选这个组合

需求是：**博客为主、频繁更新、有开发经验、本地 + Git 工作流**。

- **Astro**：现代静态站点生成器，Markdown 即内容，构建快、产物小，博客功能（标签、RSS、i18n、SEO）生态完整
- **GitHub Pages**：免费托管，绑定 `用户名.github.io` 域名
- **GitHub Actions**：`main` 分支存源码，push 后自动构建并发布，产物由 GitHub 托管

## 目录结构

```text
polarismyself.github.io/
├── .github/workflows/deploy.yml   # CI：自动构建 + 部署
├── public/                        # 静态资源（favicon、robots.txt）
└── src/
    ├── content/blog/              # 文章（Markdown），按语言分子目录
    │   ├── zh/
    │   └── en/
    ├── pages/                     # 页面：中文在根路径，英文在 en/ 下
    │   ├── index.astro            #   中文首页 /
    │   ├── blog/                  #   文章列表 / 详情 / 标签 / 分类
    │   └── en/                    #   英文镜像 /en/…
    ├── layouts/                   # 页面布局
    ├── components/                # 组件（导航、卡片、搜索、评论区…）
    ├── i18n/ui.ts                 # 界面文案字典
    ├── config.ts                  # 站点全局配置
    └── utils.ts                   # 工具函数（URL、日期…）
```

## 部署方式（重点）

仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**：

```yaml
# .github/workflows/deploy.yml（已配置好）
on:
  push:
    branches: [main]
```

之后每次 `git push`，Actions 会自动：

1. 安装依赖（`pnpm install`）
2. 构建静态站点（`pnpm build` → `dist/`）
3. 上传产物并发布到 Pages

## 日常写作流程

```bash
# 1. 写文章（Markdown）
# 2. 本地预览
pnpm dev
# 3. 提交推送，等一分钟自动上线
git add .
git commit -m "post: 新文章标题"
git push
```

## 后续可以做的事

- 绑定自定义域名（仓库根目录放 `CNAME` + DNS 配 CNAME 记录）
- 给文章加封面图与 Open Graph 分享卡片
- 接入 giscus 评论区（见项目 README）

就这样，祝写作愉快！🚀