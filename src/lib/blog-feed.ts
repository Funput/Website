import type { Locale } from './locales';
import type { APIRoute } from 'astro';
import { getPublishedPosts, postPath, blogPaths } from './blog';
import { FUNPUT_CONSTANTS as links } from './constants';

/**
 * JSON Feed 1.1 of the blog (https://jsonfeed.org/version/1.1).
 *
 * The Funput apps read it for their news tab, and any feed reader can subscribe to it.
 * It carries metadata only: articles open on the website, so their content and the
 * site's privacy terms stay in one place.
 */
export const blogFeed =
  (locale: Locale): APIRoute =>
  async ({ site }) => {
    const origin = site ?? links.SITE_URL;
    const posts = await getPublishedPosts(locale);
    const feed = {
      version: 'https://jsonfeed.org/version/1.1',
      title: 'Funput Blog',
      home_page_url: new URL(blogPaths[locale], origin).href,
      feed_url: new URL(blogPaths[locale] + 'feed.json', origin).href,
      description:
        locale === 'en'
          ? 'News and guides for Funput, an open-source Vietnamese keyboard.'
          : 'Cập nhật và hướng dẫn từ Funput: bộ gõ tiếng Việt mã nguồn mở.',
      language: locale,
      items: posts.map((post) => ({
        id: post.slug,
        url: new URL(postPath(post), origin).href,
        title: post.data.title,
        summary: post.data.description,
        date_published: post.data.pubDate.toISOString(),
        ...(post.data.updatedDate && { date_modified: post.data.updatedDate.toISOString() }),
        tags: post.data.tags,
      })),
    };
    return new Response(JSON.stringify(feed), {
      headers: { 'Content-Type': 'application/feed+json; charset=utf-8' },
    });
  };
