import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../dist/', import.meta.url);
// fileURLToPath 把 file: URL 转成平台原生路径；URL.pathname 在 Windows 上会带前导斜杠（/D:/...）导致扫描失败
const rootPath = fileURLToPath(root);
const sourceFiles = [];
const files = new Set();
const routes = new Set(['/']);
const siteOrigin = process.env.SITE_ORIGIN ?? 'https://opendesk.matrix.openharmony.cn';

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
      continue;
    }

    const rel = `/${relative(rootPath, path).replaceAll('\\', '/')}`;
    files.add(rel);

    if (rel.endsWith('/index.html')) {
      routes.add(rel.slice(0, -10));
    } else if (rel.endsWith('.html')) {
      routes.add(rel);
    }

    if (rel.endsWith('.html') || rel.endsWith('.xml')) sourceFiles.push(path);
  }
}

try {
  await stat(root);
} catch {
  console.error('dist/ not found. Run `pnpm build` before `pnpm check:links`.');
  process.exit(1);
}

await walk(rootPath);

const missing = [];
const docs = new Map();
const videosByPage = new Map();
const attrPattern = /(?:href|src|poster)=["']([^"']+)["']/g;
const xmlLinkPattern = /<(?:link|guid|loc)(?:\s[^>]*)?>([^<]+)<\/(?:link|guid|loc)>/g;

function decodeXml(text) {
  return text
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'");
}

function extractUrls(path, body) {
  if (path.endsWith('.xml')) {
    return [
      ...Array.from(body.matchAll(xmlLinkPattern), (match) => decodeXml(match[1].trim())),
      ...Array.from(body.matchAll(attrPattern), (match) => decodeXml(match[1].trim())),
    ];
  }

  return Array.from(body.matchAll(attrPattern), (match) => match[1]);
}

for (const path of sourceFiles) {
  const source = `/${relative(rootPath, path).replaceAll('\\', '/')}`;
  const body = await readFile(path, 'utf8');

  if (source.endsWith('/index.html')) {
    const videos = [...body.matchAll(/<video\b([^>]*)>([\s\S]*?)<\/video>/g)];
    const streams = [...body.matchAll(/<iframe\b[^>]*\.cloudflarestream\.com\/([^/"]+)\/iframe/g)]
      .map((match) => match[1]);
    if (videos.length || streams.length) {
      videosByPage.set(source, { count: videos.length + streams.length, streams });
    }
    if (source.startsWith('/en/')) {
      for (const [, attrs, content] of videos) {
        const clip = attrs.match(/\bsrc="(\/assets\/videos\/en\/[^"]+)\.mp4"/)?.[1];
        const tracks = content.match(/<track\b[^>]*>/g) ?? [];
        const hasCaptions = tracks.some((tag) =>
          tag.includes('kind="captions"') && tag.includes('srclang="en"') && tag.includes(`src="${clip}.vtt"`)
        );
        if (!clip || !hasCaptions) {
          missing.push(`${source} needs an English video and matching captions`);
        }
      }
    }
  }

  if (/^\/(en\/)?docs\/.*index\.html$/.test(source)) {
    const encoded = body.match(/data-anchors="([^"]*)"/)?.[1];
    const anchors = encoded ? JSON.parse(decodeXml(encoded)) : {};
    const ids = new Set(Array.from(body.matchAll(/\sid="([^"]+)"/g), (m) => m[1]));
    docs.set(source, { anchors, ids });
    // Check rendered section IDs, including slugs generated for repeated headings.
    for (const [, id] of body.matchAll(/<h[2-6]\b[^>]*\sid="([^"]+)"/g)) {
      if (id !== 'starlight__on-this-page' && !Object.hasOwn(anchors, id)) {
        missing.push(`${source}#${id} has no language switch target`);
      }
    }
  }

  for (const rawUrl of extractUrls(path, body)) {
    if (/^(mailto:|tel:|#|data:|javascript:)/.test(rawUrl)) continue;

    const cleanUrl = rawUrl.split('#')[0].split('?')[0];
    if (!cleanUrl) continue;

    let absoluteUrl;
    if (/^https?:/.test(cleanUrl)) {
      const parsedUrl = new URL(cleanUrl);
      if (parsedUrl.origin !== siteOrigin) continue;
      absoluteUrl = parsedUrl.pathname;
    } else {
      absoluteUrl = cleanUrl.startsWith('/')
        ? cleanUrl
        : new URL(cleanUrl, `${siteOrigin}/${relative(rootPath, path).replaceAll('\\', '/')}`).pathname;
    }

    const candidates = absoluteUrl.endsWith('/')
      ? [absoluteUrl, `${absoluteUrl}index.html`]
      : [absoluteUrl, `${absoluteUrl}/`, `${absoluteUrl}/index.html`];

    if (!candidates.some((candidate) => routes.has(candidate) || files.has(candidate))) {
      missing.push(`${source} -> ${absoluteUrl}`);
    }
  }
}

for (const [source, { count, streams }] of videosByPage) {
  if (source.startsWith('/en/')) continue;
  const target = '/en' + source;
  const translated = videosByPage.get(target);
  if (translated?.count !== count) {
    missing.push(`${target} has ${translated?.count ?? 0} videos, expected ${count}`);
  }
  if (translated?.streams.some((id) => streams.includes(id))) {
    missing.push(`${target} reuses a video from ${source}`);
  }
}

for (const [source, { anchors, ids }] of docs) {
  const target = source.startsWith('/en/') ? source.slice(3) : '/en' + source;
  const other = docs.get(target);
  if (!other) {
    missing.push(`${source} -> ${target}`);
    continue;
  }
  for (const [from, to] of Object.entries(anchors)) {
    if (!ids.has(from) || !other.ids.has(to)) {
      missing.push(`${source}#${from} -> ${target}#${to}`);
    }
  }
}

if (missing.length > 0) {
  console.error(`Found ${missing.length} missing internal link(s):`);
  for (const item of missing) console.error(item);
  process.exit(1);
}

console.log(`Checked ${sourceFiles.length} HTML/XML file(s); no missing internal links.`);
