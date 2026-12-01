import rawPages from '../content/site-content.json';

export type PreservedPage = {
  url: string;
  title: string;
  description: string;
  canonical: string;
  h1: string[];
  headings: string[];
  paragraphs: string[];
  links: Array<{ text: string; href: string }>;
};

export const pages = rawPages as PreservedPage[];

export function pathFor(page: PreservedPage) {
  return new URL(page.url).pathname || '/';
}

export function getPage(pathname: string) {
  const normalized = pathname === '' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}`;
  return pages.find((page) => pathFor(page) === normalized);
}

export const casePages = pages.filter((page) => pathFor(page).startsWith('/cases/'));

export const b2cFeaturedSlugs = [
  'detached-house-erv',
  'townhouse-ventilation',
  'studio-hueven-w',
  'multi-family-commercial',
  'aged-erv-replacement',
  'jeju-erv-installation',
];

export const b2cCases = b2cFeaturedSlugs
  .map((slug) => getPage(`cases/${slug}`))
  .filter((page): page is PreservedPage => Boolean(page));

export const extraRoutes = [
  { path: '/services/bathroom/huzent', lastModified: '2026-12-02' },
] as const;

export function sourceLink(page: PreservedPage) {
  return page.links.find((link) => link.href.includes('blog.naver.com'));
}
