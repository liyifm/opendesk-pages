/** @typedef {'en' | 'zh-CN'} DocsLocale */

/** @param {string} path @returns {DocsLocale} */
export function pageLocale(path) {
  return path.startsWith('/en/') ? 'en' : 'zh-CN';
}

/** @param {string} path @param {DocsLocale} locale */
export function localPath(path, locale) {
  const rootPath = path.replace(/^\/en\//, '/');
  return locale === 'en' ? '/en' + rootPath : rootPath;
}

/** @param {string | null} saved @param {readonly string[]} languages @returns {DocsLocale} */
export function preferredLocale(saved, languages) {
  if (saved === 'en' || saved === 'zh-CN') return saved;
  for (const language of languages) {
    const base = language.toLowerCase().split('-')[0];
    if (base === 'en') return 'en';
    if (base === 'zh') return 'zh-CN';
  }
  return 'zh-CN';
}
