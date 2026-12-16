import rss from '@astrojs/rss';
import type { DocsLocale } from './docs-locale.mjs';
import { siteReleases } from './site-releases';

export async function releaseFeed(site: URL, locale: DocsLocale) {
  const en = locale === 'en';
  const releases = await siteReleases(locale);
  return rss({
    title: en ? 'OpenDesk release notes' : 'OpenDesk 更新日志',
    description: en ? 'Changes in stable and nightly builds of OpenDesk.' : 'OpenDesk 稳定版和每日构建更新记录。',
    site,
    customData: `<language>${locale}</language>`,
    items: releases.map(({ source, text, item }) => ({
      title: text.data.title,
      pubDate: source.data.date,
      link: item.noteUrl,
      description: (text.body ?? '').replace(/\s+/g, ' ').slice(0, 240),
    })),
  });
}
