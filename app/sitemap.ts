import { blogPosts } from './blog/posts';
import { absoluteUrl, pageSeo } from './seo';

export default function sitemap() {
  const paths = new Set([
    ...Object.keys(pageSeo),
    ...blogPosts.map(({ id }) => `/blog/${encodeURIComponent(id)}`),
  ]);

  return Array.from(paths, (path) => ({ url: absoluteUrl(path) }));
}
