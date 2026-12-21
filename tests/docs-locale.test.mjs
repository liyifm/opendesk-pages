import assert from 'node:assert/strict';
import test from 'node:test';
import { localPath, pageLocale, preferredLocale } from '../src/lib/docs-locale.mjs';

test('explicit choice takes precedence over ordered browser preferences', () => {
  assert.equal(preferredLocale('zh-CN', ['en-US']), 'zh-CN');
  assert.equal(preferredLocale(null, ['fr-FR', 'en-GB', 'zh-CN']), 'en');
  assert.equal(preferredLocale(null, ['zh-Hans', 'en']), 'zh-CN');
  assert.equal(preferredLocale(null, ['fr-FR', 'zh-CN']), 'zh-CN');
});

test('English is the fallback when no browser language matches', () => {
  assert.equal(preferredLocale(null, ['fr-FR', 'ja-JP']), 'en');
  assert.equal(preferredLocale('unknown', ['fr']), 'en');
  assert.equal(preferredLocale(null, []), 'en');
});

test('changing language preserves the topic and applying a preference twice is safe', () => {
  const path = '/docs/quickstart/desktop/';
  const english = '/en' + path;
  assert.equal(localPath(path, 'en'), english);
  assert.equal(localPath(english, 'en'), english);
  assert.equal(localPath(english, 'zh-CN'), path);
  assert.equal(pageLocale(english), 'en');
});
