/**
 * 站点全局配置 —— 部署前请把这里的信息改成你自己的。
 */
export const siteConfig = {
  /** 站点标题（显示在浏览器标签页与首页 hero） */
  name: 'PolarisMyself',
  /** 显示在页脚的作者名 */
  author: 'PolarisMyself (StarDustDreamer)',
  /** 站点描述（用于 SEO / RSS / 分享卡片） */
  description:
    'StarDustDreamer 的个人博客：记录技术、生活与思考。Built with Astro ✦ Hosted on GitHub Pages.',
  /** 站点地址，与 astro.config.mjs 中的 site 保持一致 */
  site: 'https://polarismyself.github.io',
  /** GitHub 主页链接 */
  github: 'https://github.com/PolarisMyself',

  /**
   * giscus 评论区配置（基于 GitHub Discussions，无需自建后端）。
   * 使用方法见 README「配置评论区（giscus）」一节。
   * 获取 repoId / categoryId：https://giscus.app
   */
  giscus: {
    /** 是否启用评论区 */
    enabled: false,
    /** 格式：用户名/仓库名（该仓库需已开启 Discussions） */
    repo: 'PolarisMyself/PolarisMyself.github.io',
    repoId: '',
    /** Discussions 中的分类（建议新建 "Announcements" / "General"） */
    category: 'Announcements',
    categoryId: '',
  },
} as const;