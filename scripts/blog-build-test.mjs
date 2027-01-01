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
import { readPosts } from './blog.mjs';

const dir = mkdtempSync(join(tmpdir(), 'funput-blog-'));
function build() {
  execFileSync(process.execPath, ['scripts/blog-check.mjs'], { cwd: dir, stdio: 'inherit' });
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
  const legacy = join(dir, 'src/content/blog-legacy.json');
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
  const saveLegacy = () => writeFileSync(legacy, JSON.stringify(posts.map((p) => p.key)));
  saveLegacy();
  // An English draft must not activate navigation or publish a feed.
  execFileSync(
    process.execPath,
    ['scripts/blog-new.mjs', 'draft-test', 'ban-nhap-test', 'draft-test', 'mdx'],
    { cwd: dir },
  );
  build();
  const llms = join(dir, 'public/llms.txt');
  let links = readFileSync(llms, 'utf8');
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
    links += '\nhttps://funput.app/en/blog/' + slug + '/';
    writeFileSync(llms, links);
    saveLegacy();
    if (i === 1 || i === 11) build();
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
