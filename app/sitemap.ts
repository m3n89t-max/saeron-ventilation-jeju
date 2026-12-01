import type { MetadataRoute } from 'next';
import { extraRoutes, pages, pathFor } from '../lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const preserved: MetadataRoute.Sitemap = pages.map((page) => {
    const path = pathFor(page);
    return {
      url: `https://saeronvent.co.kr${path === '/' ? '' : path}`,
      lastModified: new Date('2026-11-30'),
      changeFrequency: path === '/' ? 'weekly' : 'monthly',
      priority: path === '/' ? 1 : path.startsWith('/services/') ? 0.8 : 0.7,
    };
  });

  const added: MetadataRoute.Sitemap = extraRoutes.map((route) => ({
    url: `https://saeronvent.co.kr${route.path}`,
    lastModified: new Date(route.lastModified),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  return [...preserved, ...added];
}
