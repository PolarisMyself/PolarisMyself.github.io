import type { Locale } from './i18n/ui';

const LOCALE_SEGMENT = /^\/(zh|en)(\/|$)/;

/**
 * 生成带语言前缀的 URL。
 * 默认语言（zh）不带前缀：/blog/xxx/；英文带前缀：/en/blog/xxx/。
 */
export function localizedUrl(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'zh') {
    return clean === '/' ? '/' : clean;
  }
  return `/${locale}${clean}`;
}

/** 去掉 URL 中的语言前缀，得到「语言无关」的路径（用于语言切换等场景） */
export function stripLocale(path: string): string {
  return path.replace(LOCALE_SEGMENT, '/');
}

/** 格式化日期：中文用 zh-CN 长格式，英文用 en-US 长格式 */
export function formatDate(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** 从文章 id（如 "zh/hello-astro.md" 或 "en/dev/foo.mdx"）中取出 slug 部分。
 * content collections 的 entry.id 形如 "<locale>/<path>.md"（带扩展名），
 * 这里统一剥离扩展名，保证文章 URL 为 /blog/<slug>/。 */
export function slugFromId(id: string): string {
  const withoutExt = id.replace(/\.(md|mdx)$/i, '');
  return withoutExt.split('/').slice(1).join('/');
}

/**
 * URL 路径段转义：动态路由参数（如标签/分类）中不能出现 `/`，
 * 否则会破坏单段参数 `[tag]` 的路由解析。这里用 `~` 代替 `/`。
 * 例：tag "CI/CD" -> "CI~CD"（URL: /blog/tags/CI~CD/）
 */
export function escapePathSegment(value: string): string {
  return value.replace(/\//g, '~');
}

/** escapePathSegment 的逆操作：还原为原始标签/分类名 */
export function unescapePathSegment(value: string): string {
  return value.replace(/~/g, '/');
}