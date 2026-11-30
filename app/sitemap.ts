import type { MetadataRoute } from 'next';
import { pages, pathFor } from '../lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `https://saeronvent.co.kr${pathFor(page) === '/' ? '' : pathFor(page)}`,
    lastModified: new Date('2026-11-30'),
    changeFrequency: pathFor(page) === '/' ? 'weekly' : 'monthly',
    priority: pathFor(page) === '/' ? 1 : pathFor(page).startsWith('/services/') ? 0.8 : 0.7,
  }));
}
