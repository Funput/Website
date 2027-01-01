import { mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse, stringify } from 'yaml';

const locales = ['vi', 'en'];
const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;
function requireSlug(value) {
  if (typeof value !== 'string' || !slugPattern.test(value))
    throw Error('Invalid slug or translation key: ' + value);
}
export function frontmatter(source) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  if (!match) throw Error('Missing YAML frontmatter');
  return { data: parse(match[1]), body: source.slice(match[0].length).trim() };
}

export function readPosts(root) {
  return readdirSync(root, { recursive: true })
    .filter((file) => /\.mdx?$/i.test(file))
    .map((file) => {
      const path = join(root, file);
      try {
        const match = /^(vi|en)\/([^/]+)\.mdx?$/.exec(file.replaceAll('\\', '/'));
        if (!match) throw Error('Expected vi/slug.md(x) or en/slug.md(x)');
        const [, locale, slug] = match;
        requireSlug(slug);
        const { data, body } = frontmatter(readFileSync(path, 'utf8'));
        requireSlug(data.translationKey);
        if ('slug' in data || 'id' in data) throw Error('Use the filename for the slug');
        if (data.draft !== undefined && typeof data.draft !== 'boolean')
          throw Error('Invalid draft flag');
        if (
          !data.draft &&
          (!body ||
            !data.title?.trim() ||
            !data.description?.trim() ||
            !Number.isFinite(Date.parse(data.pubDate)))
        )
          throw Error('Published posts need a title, description, date and body');
        return {
          path,
          locale,
          slug,
          key: data.translationKey,
          title: data.title,
          description: data.description,
          tags: data.tags ?? [],
          date: Date.parse(data.pubDate),
          updated: data.updatedDate == null ? undefined : Date.parse(data.updatedDate),
          draft: data.draft ?? false,
        };
      } catch (error) {
        throw Error(path + ': ' + error.message);
      }
    });
}
export function validate(posts, legacy, allowed = []) {
  const pairs = new Map();
  const paths = new Set();
  for (const post of posts) {
    const id = post.locale + '/' + post.slug;
    if (paths.has(id)) throw Error(post.path + ': duplicate slug ' + id);
    paths.add(id);
    const pair = pairs.get(post.key) ?? {};
    if (pair[post.locale]) throw Error(post.path + ': duplicate translationKey ' + post.key);
    pair[post.locale] = post;
    pairs.set(post.key, pair);
  }
  if (!Array.isArray(legacy)) throw Error('Expected a legacy exception list');
  const exceptions = new Set(legacy);
  if (exceptions.size !== legacy.length) throw Error('Duplicate legacy exception');
  for (const key of legacy) {
    const { vi, en } = pairs.get(key) ?? {};
    if (!allowed.includes(key) || vi?.slug !== key || vi.draft || (en && !en.draft))
      throw Error('Invalid or obsolete legacy exception: ' + key);
  }
  for (const [key, { vi, en }] of pairs) {
    if ((!vi || vi.draft) && (!en || en.draft)) continue;
    if (exceptions.has(key)) continue;
    if (!vi || !en || vi.draft || en.draft)
      throw Error((vi ?? en).path + ': publish both vi and en for ' + key);
    if (vi.date !== en.date) throw Error(vi.path + ' and ' + en.path + ': pubDate mismatch');
  }
}

export function createDrafts(root, { key, vi, en, format = 'md' }, write = writeFileSync) {
  [key, vi, en].forEach(requireSlug);
  if (!['md', 'mdx'].includes(format)) throw Error('Expected md or mdx');
  const slugs = { vi, en };
  const posts = readPosts(root);
  if (posts.some((post) => post.key === key || post.slug === slugs[post.locale]))
    throw Error('Translation key or slug already exists');
  const template =
    '---\n' +
    stringify({
      translationKey: key,
      title: '',
      description: '',
      pubDate: new Date().toISOString().slice(0, 10),
      draft: true,
      tags: [],
    }) +
    '---\n';
  const created = [];
  try {
    for (const locale of locales) {
      mkdirSync(join(root, locale), { recursive: true });
      const path = join(root, locale, slugs[locale] + '.' + format);
      write(path, template, { flag: 'wx' });
      created.push(path);
    }
  } catch (error) {
    for (const path of created) unlinkSync(path);
    throw error;
  }
  return created;
}
