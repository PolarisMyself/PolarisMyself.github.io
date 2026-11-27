// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // 站点地址：改成你部署后的真实 URL 即可（用户站就是 username.github.io）
  site: 'https://polarismyself.github.io',

  // 多语言采用「目录结构」方案（静态站最稳妥）：
  //   默认语言中文 -> 根路径   其他语言 -> 独立目录 /en/...
  // 页面按 src/pages/ 与 src/pages/en/ 物理镜像，语言 URL 完全由目录决定。
  integrations: [sitemap()],
});