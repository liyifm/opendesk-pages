import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import test from 'node:test';

async function filesAt(root, extension) {
  const entries = await readdir(root, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(extension))
    .map((entry) => relative(root, join(entry.parentPath, entry.name)))
    .sort();
}

test('every documentation page and release has an English source with the same slug', async () => {
  for (const [source, english, extension] of [
    ['src/content/docs/docs', 'src/content/docs/en/docs', '.mdx'],
    ['src/content/release-notes', 'src/content/release-notes-en', '.md'],
  ]) {
    const expected = await filesAt(source, extension);
    assert.deepEqual(await filesAt(english, extension), expected);
    for (const file of expected) {
      const text = await readFile(join(english, file), 'utf8');
      assert.match(text, /^---\r?\n[\s\S]*?^title:\s*\S/m, file);
    }
  }
});


test('standalone articles have English counterparts', async () => {
  const root = 'src/pages';
  const sources = (await filesAt(root, '.mdx')).filter((file) => !file.startsWith('en/'));
  assert.deepEqual(await filesAt(join(root, 'en'), '.mdx'), sources);
});
