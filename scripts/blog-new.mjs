import { createInterface } from 'node:readline/promises';
import { createDrafts } from './blog.mjs';

const prompt = createInterface({ input: process.stdin, output: process.stdout });
try {
  const [key, vi, en, format] = process.argv.slice(2);
  const paths = createDrafts('src/content/blog', {
    key: key ?? (await prompt.question('Translation key: ')),
    vi: vi ?? (await prompt.question('Vietnamese slug: ')),
    en: en ?? (await prompt.question('English slug: ')),
    format: format ?? ((await prompt.question('Format (md/mdx) [md]: ')) || 'md'),
  });
  console.log(paths.join('\n'));
} finally {
  prompt.close();
}
