import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { Locale, LanguageAlternates } from './locales';

export type BlogPost = CollectionEntry<'blog'> & { locale: Locale; slug: string };
export const blogPaths: LanguageAlternates = { vi: '/blog/', en: '/en/blog/' };

export async function getPublishedPosts(locale: Locale): Promise<BlogPost[]> {
  const posts = await getCollection(
    'blog',
    ({ id, data }) => !data.draft && id.startsWith(locale + '/'),
  );
  return posts
    .map((post) => ({ ...post, locale, slug: post.id.slice(locale.length + 1) }))
    .sort(
      (a, b) =>
        b.data.pubDate.valueOf() - a.data.pubDate.valueOf() ||
        a.data.translationKey.localeCompare(b.data.translationKey, 'en'),
    );
}

export function postPath(post: BlogPost) {
  return blogPaths[post.locale] + post.slug + '/';
}

export async function articlePaths(locale: Locale) {
  const other = locale === 'vi' ? 'en' : 'vi';
  const translations = new Map(
    (await getPublishedPosts(other)).map((p) => [p.data.translationKey, postPath(p)]),
  );
  return (await getPublishedPosts(locale)).map((post) => {
    const url = translations.get(post.data.translationKey);
    const languageAlternates = url
      ? locale === 'vi'
        ? { vi: postPath(post), en: url }
        : { vi: url, en: postPath(post) }
      : undefined;
    return { params: { slug: post.slug }, props: { post, languageAlternates } };
  });
}

export async function hasEnglishBlog() {
  return (
    (await getCollection('blog', ({ id, data }) => id.startsWith('en/') && !data.draft)).length > 0
  );
}
