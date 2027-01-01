import { readFileSync } from 'node:fs';
import { readPosts, validate } from './blog.mjs';

const posts = readPosts('src/content/blog');
const legacy = JSON.parse(readFileSync('src/content/blog-legacy.json', 'utf8'));
// Migration is complete. The same rule applies locally and against every PR base.
validate(posts, legacy);
console.log('Blog OK:', posts.length, 'entries,', legacy.length, 'legacy exceptions');
