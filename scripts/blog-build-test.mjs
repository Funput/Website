// Exercise Astro routing in a disposable site. Never write sample posts into the real collection.
import { execFileSync } from 'node:child_process';
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { stringify } from 'yaml';
import { readPosts, validate } from './blog.mjs';

const dir = mkdtempSync(join(tmpdir(), 'funput-blog-'));
function build(remaining) {
  // Only this disposable site models the historical one-language exceptions.
  const keys = remaining.map((post) => post.key);
  validate(readPosts(join(dir, 'src/content/blog')), keys, keys);
  execFileSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
    cwd: dir,
    stdio: 'inherit',
  });
  execFileSync('python3', ['scripts/check_seo.py'], { cwd: dir, stdio: 'inherit' });
}
try {
  for (const file of [
    'src',
    'scripts',
    'public',
    'astro.config.mjs',
    'package.json',
    'tsconfig.json',
  ])
    cpSync(file, join(dir, file), { recursive: true });
  symlinkSync(resolve('node_modules'), join(dir, 'node_modules'), 'dir');
  const root = join(dir, 'src/content/blog');
  const posts = readPosts(root).filter((p) => p.locale === 'vi' && !p.draft);
  const english = join(root, 'en');
  rmSync(english, { recursive: true, force: true });
  mkdirSync(english);
  // The zero-translation scenario mirrors the initial migration with stable Vietnamese IDs.
  for (const post of posts) {
    if (post.slug !== post.key) {
      const source = readFileSync(post.path, 'utf8');
      writeFileSync(
        post.path,
        source.replace(/^translationKey:.*$/m, 'translationKey: ' + post.slug),
      );
      post.key = post.slug;
    }
  }
  // An English draft must not activate navigation or publish a feed.
  execFileSync(
    process.execPath,
    ['scripts/blog-new.mjs', 'draft-test', 'ban-nhap-test', 'draft-test', 'mdx'],
    { cwd: dir },
  );
  const llms = join(dir, 'public/llms.txt');
  const original = readFileSync(llms, 'utf8');
  const links = [];
  function saveLinks() {
    writeFileSync(
      llms,
      original.replace(/^## Blog in English[\s\S]*?(?=^## )/m, () =>
        ['## Blog in English', '', ...links, '', ''].join('\n'),
      ),
    );
  }
  saveLinks();
  build(posts);
  for (let i = 1; i <= 11; i++) {
    const post = posts.shift();
    const slug = 'example-' + i;
    const data = {
      translationKey: post.key,
      title: 'Example ' + i,
      description: 'English guide ' + i,
      pubDate: new Date(post.date).toISOString(),
    };
    writeFileSync(
      join(english, slug + '.md'),
      '---\n' + stringify(data) + '---\n\n## Example\n\nFunput.\n',
    );
    links.push(`- [${data.title}](https://funput.app/en/blog/${slug}/): ${data.description}`);
    if (i === 1 || i === 11) {
      saveLinks();
      build(posts);
    }
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
