/**
 * 界面文案（UI 字符串）多语言字典。
 * 新增文案时：在 zh 和 en 里各加一个同 key 的条目，并在下方 UIKey 类型中体现。
 */

export const languages = {
  zh: '简体中文',
  en: 'English',
} as const;

export type Locale = keyof typeof languages;

export const defaultLocale: Locale = 'zh';

export const ui = {
  zh: {
    'nav.home': '首页',
    'nav.blog': '博客',
    'nav.tags': '标签',
    'nav.categories': '分类',
    'nav.about': '关于',
    'nav.search': '搜索',
    'home.welcome': '✨ 记录技术、生活与思考的小站。',
    'home.recent': '最新文章',
    'home.viewAll': '查看全部',
    'blog.latest': '全部文章',
    'blog.readMore': '阅读全文',
    'blog.back': '返回博客',
    'blog.pagination.prev': '上一页',
    'blog.pagination.next': '下一页',
    'blog.empty': '还没有文章，去写第一篇吧！',
    'search.placeholder': '输入关键词搜索文章…',
    'search.hint': '支持标题、标签、分类与正文的全文匹配。',
    'search.results': '搜索结果',
    'search.empty': '没有找到相关文章',
    'comments.title': '评论',
    'updated': '更新于',
  },
  en: {
    'nav.home': 'Home',
    'nav.blog': 'Blog',
    'nav.tags': 'Tags',
    'nav.categories': 'Categories',
    'nav.about': 'About',
    'nav.search': 'Search',
    'home.welcome': '✨ A small site for tech, life and thoughts.',
    'home.recent': 'Latest Posts',
    'home.viewAll': 'View all',
    'blog.latest': 'All posts',
    'blog.readMore': 'Read more',
    'blog.back': 'Back to blog',
    'blog.pagination.prev': 'Previous',
    'blog.pagination.next': 'Next',
    'blog.empty': 'No posts yet — write the first one!',
    'search.placeholder': 'Search posts…',
    'search.hint': 'Full-text match across titles, tags, categories and body.',
    'search.results': 'Search results',
    'search.empty': 'No matching posts',
    'comments.title': 'Comments',
    'updated': 'Updated',
  },
} as const;

export type UIKey = keyof typeof ui['zh'];

/** 从当前 URL 推断语言（/zh 前缀之外默认走默认语言） */
export function getLocaleFromUrl(url: URL): Locale {
  const [, first] = url.pathname.split('/');
  if (first && first in languages) {
    return first as Locale;
  }
  return defaultLocale;
}

export function t(locale: Locale, key: UIKey): string {
  return ui[locale][key];
}