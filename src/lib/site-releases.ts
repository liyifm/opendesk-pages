import { getCollection } from 'astro:content';
import { toDownloadItem } from './releases';
import { localPath, type DocsLocale } from './docs-locale.mjs';

export async function siteReleases(locale: DocsLocale) {
  const en = locale === 'en';
  const sources = await getCollection('releaseNotes');
  const translations = en ? await getCollection('releaseNotesEn') : [];
  const english = new Map(translations.map((entry) => [entry.id, entry]));

  return sources.sort((a, b) => b.data.date.getTime() - a.data.date.getTime()).map((source) => {
    const text = en ? english.get(source.id) : source;
    if (!text) throw new Error(`Missing English release note: ${source.id}`);
    const item = toDownloadItem(source)!;
    return {
      source,
      text,
      item: {
        ...item,
        title: text.data.title,
        version: item.version === source.data.title ? text.data.title : item.version,
        summary: text.data.summary ?? text.data.title,
        noteUrl: localPath(item.noteUrl, locale),
      },
    };
  });
}
