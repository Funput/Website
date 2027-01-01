import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createDrafts, readPosts, validate } from './blog.mjs';

function folder(t) {
  const dir = mkdtempSync(join(tmpdir(), 'blog-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return dir;
}
const entry = { key: 'guide', vi: 'huong-dan', en: 'guide' };
for (const format of ['md', 'mdx']) {
  test('create two drafts: ' + format, (t) => {
    const root = folder(t);
    const paths = createDrafts(root, { ...entry, format });
    assert.deepEqual(paths, [
      join(root, 'vi', 'huong-dan.' + format),
      join(root, 'en', 'guide.' + format),
    ]);
    const posts = readPosts(root);
    assert.equal(posts.length, 2);
    assert.ok(
      posts.every(
        (p) =>
          p.draft && p.key === entry.key && Number.isFinite(p.date) && p.date === posts[0].date,
      ),
    );
    validate(posts, []);
    assert.throws(
      () => createDrafts(root, { key: 'other', vi: 'huong-dan', en: 'other' }),
      /exists/,
    );
    assert.throws(() => createDrafts(root, { key: 'guide', vi: 'abc', en: 'def' }), /exists/);
    assert.deepEqual(readPosts(root), posts);
  });
}
test('reject unsafe names and roll back on a second write failure', (t) => {
  const root = folder(t);
  assert.throws(() => createDrafts(root, { ...entry, en: '../guide' }), /Invalid/);
  let calls = 0;
  assert.throws(
    () =>
      createDrafts(root, entry, (...args) => {
        if (++calls === 2) throw Error('second write');
        writeFileSync(...args);
      }),
    /second write/,
  );
  assert.deepEqual(readPosts(root), []);
});
const vi = { locale: 'vi', key: 'guide', slug: 'guide', date: 1, path: 'vi/guide.md' };
const en = { ...vi, locale: 'en', slug: 'tutorial', path: 'en/tutorial.md' };
test('publish pairs with independent slugs and a shared date', () => {
  validate([vi, en], []);
  validate([{ ...vi, draft: true }], []);
  for (const posts of [[vi], [en], [vi, { ...en, draft: true }], [{ ...vi, draft: true }, en]])
    assert.throws(() => validate(posts, []), /publish both/);
  assert.throws(() => validate([vi, en, { ...en, slug: 'other' }], []), /duplicate translationKey/);
  assert.throws(() => validate([vi, en, { ...en, key: 'other' }], []), /duplicate slug/);
  assert.throws(() => validate([vi, { ...en, date: 2 }], []), /pubDate/);
});
test('production cannot restore an exception after migration', () => {
  assert.throws(() => validate([vi], ['guide']), /legacy/);
  assert.throws(() => validate([vi, en], {}), /legacy/);
  assert.throws(() => validate([vi, { ...en, key: 'different' }], []), /publish both/);
  validate([{ ...en, draft: true }], []);
});
test('only the migration fixtures may opt in to legacy posts', () => {
  validate([vi, { ...en, draft: true }], ['guide'], ['guide']);
  assert.throws(() => validate([vi], ['guide'], []), /legacy/);
  assert.throws(() => validate([vi, en], ['guide'], ['guide']), /legacy/);
  assert.throws(() => validate([{ ...vi, slug: 'changed' }], ['guide'], ['guide']), /legacy/);
});
