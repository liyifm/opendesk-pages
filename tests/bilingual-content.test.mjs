import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import test from 'node:test';

async function filesAt(root, extension) {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
    .map((entry) => relative(root, join(entry.parentPath, entry.name)).split(sep).join('/'))
    .sort();
}

const docs = 'src/content/docs/docs';
const translatedDocs = 'src/content/docs/en/docs';

for (const [source, english, extension] of [
  [docs, translatedDocs, '.mdx'],
  ['src/content/release-notes', 'src/content/release-notes-en', '.md'],
  ['src/pages', 'src/pages/en', '.mdx'],
]) {
  test(`English files in ${english} match the originals and contain English prose`, async () => {
    const originals = (await filesAt(source, extension)).filter((file) => !file.startsWith('en/'));
    assert.deepEqual(await filesAt(english, extension), originals);
    for (const file of originals) {
      const text = await readFile(join(english, file), 'utf8');
      const header = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
      assert.match(header?.[1] ?? '', /^title:[ \t]*\S/m, file);
      const prose = text.slice(header[0].length)
        .replace(/^(```|~~~).*?^\1[ \t]*$/gms, '')
        .replace(/\{\/\*[\s\S]*?\*\/\}|`[^`\n]*`|^import .*|<[^>]+>/gm, '')
        .replace('**Python安装器**', ''); // AppGallery lists this app under its Chinese name.
      assert.match(prose.replace(/^#+ .*/gm, ''), /[a-zA-Z]{2}/, `${file} has no English body`);
      assert.doesNotMatch(prose, /\p{Script=Han}/u, `Check untranslated text in ${file}`);
    }
  });
}

test('CLI commands, configuration fields and ACP methods match in both languages', async () => {
  for (const [file, pattern] of [
    ['manual/cli.mdx', /`(\/[\w-]+)\b/g],
    ['dev/config-format.mdx', /^\| `([\w.]+)`/gm],
    ['dev/acp-server-api.mdx', /\b(session\/\w+)/g],
  ]) {
    async function identifiers(root) {
      const source = await readFile(join(root, file), 'utf8');
      return new Set([...source.matchAll(pattern)].map((m) => m[1]));
    }
    const expected = await identifiers(docs);
    assert.ok(expected.size, file);
    assert.deepEqual(await identifiers(translatedDocs), expected, file);
  }
});

test('English stable release titles match the published version', async () => {
  const root = 'src/content/release-notes';
  for (const file of await filesAt(root, '-stable-release.md')) {
    const original = await readFile(join(root, file), 'utf8');
    const translated = await readFile(join(root + '-en', file), 'utf8');
    const version = original.match(/^version:\s*["']?([\d.]+)/m)?.[1];
    assert.ok(version, file);
    assert.equal(translated.match(/^title:.*?\b(\d+\.\d+\.\d+)\b/m)?.[1], version, file);
  }
});

test('English guides retain reference tables, callouts and expandable instructions', async () => {
  for (const file of await filesAt(docs, '.mdx')) {
    const [original, translation] = await Promise.all([docs, translatedDocs].map(async root =>
      (await readFile(join(root, file), 'utf8')).replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm, '')
    ));
    for (const marker of [/^\s*\|[ :|-]+\|\s*$/gm, /^:::tip\b/gm, /^:::caution\b/gm, /<details\b/g]) {
      const count = text => [...text.matchAll(marker)].length;
      assert.ok(count(translation) >= count(original), `${file} is missing a translated ${marker}`);
    }
  }
});
