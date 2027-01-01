import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { frontmatter, readPosts, validate } from './blog.mjs';

const legacyFile = 'src/content/blog-legacy.json';
const root = 'src/content/blog';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' });
function allowedExceptions(base) {
  if (!base) return undefined;
  if (!/^[a-f0-9]{40}$/.test(base)) throw Error('Expected a base commit SHA');
  if (git('ls-tree', '--name-only', base, legacyFile).trim())
    return JSON.parse(git('show', base + ':' + legacyFile));
  // Before migration, the only eligible posts are public files from the flat collection.
  return git('ls-tree', '--name-only', base, root + '/')
    .split('\n')
    .filter((file) => /\.mdx?$/.test(file))
    .filter((file) => !frontmatter(git('show', base + ':' + file)).data.draft)
    .map((file) =>
      file
        .split('/')
        .pop()
        .replace(/\.mdx?$/, ''),
    );
}
const posts = readPosts(root);
const legacy = JSON.parse(readFileSync(legacyFile, 'utf8'));
validate(posts, legacy, allowedExceptions(process.env.BLOG_BASE_SHA));
console.log('Blog OK:', posts.length, 'entries,', legacy.length, 'legacy exceptions');
