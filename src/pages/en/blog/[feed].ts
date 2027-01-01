import { hasEnglishBlog } from '../../../lib/blog';
import { blogFeed } from '../../../lib/blog-feed';
export async function getStaticPaths() {
  return (await hasEnglishBlog()) ? [{ params: { feed: 'feed.json' } }] : [];
}
export const GET = blogFeed('en');
