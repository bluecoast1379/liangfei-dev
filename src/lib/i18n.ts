import { defineI18n } from 'fumadocs-core/i18n';
import { defineI18nUI, type Translations } from 'fumadocs-ui/i18n';

/**
 * Active site locales.
 * To enable Traditional Chinese, Japanese, or Korean later:
 * 1. Add 'zh-TW', 'ja', or 'ko' to ACTIVE_LANGUAGES below.
 * 2. Add corresponding `*.zh-TW.mdx`, `*.ja.mdx`, or `*.ko.mdx` files under `content/docs/`.
 * UI translations and routing already support these locales out of the box.
 */
export const ACTIVE_LANGUAGES = ['zh', 'en'] as const;

export type AppLocale = (typeof ACTIVE_LANGUAGES)[number];

export const DEFAULT_LOCALE: AppLocale = 'zh';

export const i18n = defineI18n({
  defaultLanguage: DEFAULT_LOCALE,
  languages: [...ACTIVE_LANGUAGES],
  hideLocale: 'default-locale',
  parser: 'dot',
  fallbackLanguage: DEFAULT_LOCALE,
});

const LOCALE_TRANSLATIONS: Record<string, Partial<Translations> & { displayName: string }> = {
  zh: {
    displayName: '简体中文',
    'Search(search trigger)': '搜索内容',
    'Search(search dialog)': '搜索技巧、提示词、Skill 或 Agent…',
    'No results found(search dialog)': '未找到匹配内容',
    'On this page(table of contents)': '本页目录',
    'No Headings(table of contents)': '无章节标题',
    'Table of Contents(inline table of contents)': '目录',
    'Last updated on(page footer)': '最后更新于',
    'Previous Page(pagination)': '上一篇',
    'Next Page(pagination)': '下一篇',
    'Choose a language(language switcher)': '切换语言',
    'Language(language switcher)': '语言',
    'Edit on GitHub(edit page)': '在 GitHub 上编辑',
    'Copy Markdown(page actions)': '复制 Markdown',
    'Copied Markdown(page actions)': '已复制 Markdown',
    'Open(page actions)': '打开方式',
    'View as Markdown(page actions)': '查看 Markdown 原文',
    'Open in GitHub(page actions)': '在 GitHub 查看',
    'Open in Claude(page actions)': '在 Claude 中打开',
    'Open in ChatGPT(page actions)': '在 ChatGPT 中打开',
    'Open in Cursor(page actions)': '在 Cursor 中打开',
    'Collapse Sidebar(sidebar)(aria-label)': '收起侧边栏',
    'Hide Sidebar(sidebar)': '隐藏侧边栏',
    'Show Sidebar(sidebar)': '展开侧边栏',
    'Light(theme switcher)(aria-label)': '浅色模式',
    'Dark(theme switcher)(aria-label)': '深色模式',
    'System(theme switcher)(aria-label)': '跟随系统',
    'Page Not Found(404 not found page)': '页面不存在',
    'Back to Home(404 not found page)': '返回首页',
    'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 not found page)':
      '你访问的页面可能已移动、重命名或尚未发布。',
  },
  en: {
    displayName: 'English',
    'Search(search trigger)': 'Search',
    'Search(search dialog)': 'Search tips, prompts, skills, or agents…',
  },
  'zh-TW': {
    displayName: '繁體中文',
    'Search(search trigger)': '搜尋內容',
    'Search(search dialog)': '搜尋技巧、提示詞、Skill 或 Agent…',
    'No results found(search dialog)': '找不到相符內容',
    'On this page(table of contents)': '本頁目錄',
    'Previous Page(pagination)': '上一篇',
    'Next Page(pagination)': '下一篇',
    'Choose a language(language switcher)': '切換語言',
    'Edit on GitHub(edit page)': '在 GitHub 上編輯',
    'Copy Markdown(page actions)': '複製 Markdown',
    'Copied Markdown(page actions)': '已複製 Markdown',
    'Open(page actions)': '開啟方式',
    'Page Not Found(404 not found page)': '找不到頁面',
    'Back to Home(404 not found page)': '返回首頁',
  },
  ja: {
    displayName: '日本語',
    'Search(search trigger)': '検索',
    'Search(search dialog)': 'Tips・プロンプト・Skill・Agent を検索…',
    'No results found(search dialog)': '該当する結果が見つかりません',
    'On this page(table of contents)': 'このページの内容',
    'Previous Page(pagination)': '前のページ',
    'Next Page(pagination)': '次のページ',
    'Choose a language(language switcher)': '言語を切り替え',
    'Edit on GitHub(edit page)': 'GitHub で編集',
    'Copy Markdown(page actions)': 'Markdown をコピー',
    'Copied Markdown(page actions)': 'コピーしました',
    'Open(page actions)': '開く',
    'Page Not Found(404 not found page)': 'ページが見つかりません',
    'Back to Home(404 not found page)': 'ホームに戻る',
  },
  ko: {
    displayName: '한국어',
    'Search(search trigger)': '검색',
    'Search(search dialog)': '팁, 프롬프트, Skill 또는 Agent 검색…',
    'No results found(search dialog)': '검색 결과가 없습니다',
    'On this page(table of contents)': '이 페이지의 목차',
    'Previous Page(pagination)': '이전 페이지',
    'Next Page(pagination)': '다음 페이지',
    'Choose a language(language switcher)': '언어 선택',
    'Edit on GitHub(edit page)': 'GitHub에서 편집',
    'Copy Markdown(page actions)': 'Markdown 복사',
    'Copied Markdown(page actions)': '복사됨',
    'Open(page actions)': '열기',
    'Page Not Found(404 not found page)': '페이지를 찾을 수 없습니다',
    'Back to Home(404 not found page)': '홈으로 돌아가기',
  },
};

export const i18nUI = defineI18nUI(
  i18n,
  Object.fromEntries(
    ACTIVE_LANGUAGES.map((lang) => [lang, LOCALE_TRANSLATIONS[lang] ?? { displayName: lang }]),
  ) as Record<AppLocale, Record<string, string> & { displayName?: string }>,
);

const activeLocaleSet = new Set<string>(ACTIVE_LANGUAGES);

export function isAppLocale(value: string | undefined): value is AppLocale {
  return Boolean(value && activeLocaleSet.has(value));
}

export function getLocaleFromPathname(pathname: string): AppLocale {
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  if (firstSegment && isAppLocale(firstSegment)) {
    return firstSegment;
  }
  return DEFAULT_LOCALE;
}

export function getLocaleHomeUrl(locale: AppLocale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}`;
}

export function parseDocSplat(splat?: string): {
  locale: AppLocale;
  slugs: string[];
  redirectTo?: string;
} {
  const segments = (splat ?? '').split('/').filter(Boolean);
  const first = segments[0];

  if (first === DEFAULT_LOCALE) {
    const rest = segments.slice(1);
    return {
      locale: DEFAULT_LOCALE,
      slugs: rest,
      redirectTo: rest.length ? `/${rest.join('/')}` : '/',
    };
  }

  if (first && isAppLocale(first)) {
    return {
      locale: first,
      slugs: segments.slice(1),
    };
  }

  return {
    locale: DEFAULT_LOCALE,
    slugs: segments,
  };
}
