import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';

const huzentPath = new URL('../content/huzent.json', import.meta.url);
const preservedPath = new URL('../content/site-content.json', import.meta.url);
const pagePath = new URL('../app/services/bathroom/huzent/page.tsx', import.meta.url);
const sitemapPath = new URL('../app/sitemap.ts', import.meta.url);

async function loadJson(url) {
  return JSON.parse(await readFile(url, 'utf8'));
}

// 2026-12-02 himpel.com/kr/agency 제주 조회 및 himpelmall 휴젠뜨 카테고리에서 확인한 값
const OFFICIAL_MODEL_CODES = [
  'FHD2-C150P_PALETTE_NEO',
  'FHD2-C150P_NOVA_T0004',
  'FHD2-C150P_NOVA_T0002',
  'FHD2-C150P_AUTO_IoT',
  'FHD3-C150P_MT',
  'FHD3-C150P',
  'FHD2-C150P_PALETTE',
  'FHD2-C150P_PALETTE_VE4',
];

test('휴젠뜨 콘텐츠에 필수 메타가 있고 H1은 하나다', async () => {
  const content = await loadJson(huzentPath);
  assert.equal(content.path, '/services/bathroom/huzent');
  assert.ok(content.title && content.title.includes('휴젠뜨'));
  assert.ok(content.description && content.description.length >= 40);
  assert.equal(typeof content.h1, 'string');
  assert.ok(content.h1.includes('휴젠뜨'));
});

test('모델 라인업은 힘펠 공식몰에서 확인한 모델코드만 사용한다', async () => {
  const content = await loadJson(huzentPath);
  assert.ok(content.models.length >= 6, '모델 6개 이상');
  for (const model of content.models) {
    assert.ok(model.name, '모델명 필요');
    assert.ok(
      OFFICIAL_MODEL_CODES.includes(model.code),
      `${model.code} 는 확인된 공식 모델코드가 아님`,
    );
  }
  assert.equal(new Set(content.models.map((m) => m.code)).size, content.models.length);
});

test('출처가 붙지 않는 영역에는 금액 수치를 넣지 않는다', async () => {
  const content = await loadJson(huzentPath);
  const { rental, blogPosts, ...rest } = content;
  const raw = JSON.stringify(rest);
  const forbidden = [/\d{1,3},\d{3}\s*원/, /설치비\s*\d/, /\d+\s*만\s*원/, /타공\s*\d{3}/];
  for (const pattern of forbidden) {
    assert.equal(pattern.test(raw), false, `출처 없는 수치 패턴 발견: ${pattern}`);
  }
});

test('렌탈 금액은 자사 블로그 출처와 확인 날짜를 함께 표기한다', async () => {
  const { rental } = await loadJson(huzentPath);
  assert.match(rental.source, /^https:\/\/blog\.naver\.com\/m3n89t\/\d+$/);
  assert.match(rental.asOf, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(rental.plans.length >= 2);
  for (const plan of rental.plans) {
    assert.ok(plan.model && plan.term && plan.normal, '모델·기간·정상가 필요');
  }
  assert.ok(rental.note.includes('바뀝니다') || rental.note.includes('변경'), '변동 가능 안내 필요');
});

test('시공 순서는 자사 기록을 근거로 다섯 단계 이상 서술한다', async () => {
  const { process: flow } = await loadJson(huzentPath);
  assert.ok(flow.steps.length >= 5);
  for (const step of flow.steps) {
    assert.ok(step.title && step.body);
  }
  assert.match(flow.note, /블로그|사례|기록/);
});

test('참고 기록은 모두 자사 블로그 글을 가리킨다', async () => {
  const { blogPosts } = await loadJson(huzentPath);
  assert.ok(blogPosts.length >= 5);
  for (const post of blogPosts) {
    assert.match(post.href, /^https:\/\/blog\.naver\.com\/m3n89t\/\d+$/);
    assert.ok(post.title);
    assert.match(post.date, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.equal(new Set(blogPosts.map((post) => post.href)).size, blogPosts.length);
});

test('출처 링크는 힘펠 공식 도메인 또는 자사 블로그를 가리킨다', async () => {
  const content = await loadJson(huzentPath);
  assert.ok(content.sources.length >= 2);
  for (const source of content.sources) {
    assert.match(
      source.href,
      /^https:\/\/((www\.)?himpel(mall)?\.(com|co\.kr)|blog\.naver\.com\/m3n89t)\//,
    );
    assert.ok(source.label);
  }
});

test('FAQ는 질문과 답변 쌍을 갖는다', async () => {
  const content = await loadJson(huzentPath);
  assert.ok(content.faq.length >= 4);
  for (const item of content.faq) {
    assert.ok(item.q && item.a, 'q/a 필요');
  }
});

test('신규 라우트가 보존 매니페스트의 29개 URL을 건드리지 않는다', async () => {
  const preserved = await loadJson(preservedPath);
  assert.equal(preserved.length, 29);
  assert.equal(
    preserved.some((page) => page.url.endsWith('/services/bathroom/huzent')),
    false,
    '보존 매니페스트는 그대로 유지',
  );
});

test('신규 라우트가 sitemap에 추가된다', async () => {
  const sitemap = await readFile(sitemapPath, 'utf8');
  assert.match(sitemap, /extraRoutes|\/services\/bathroom\/huzent/);
});

test('전용 페이지 파일이 FAQPage와 HowTo JSON-LD를 포함한다', async () => {
  const page = await readFile(pagePath, 'utf8');
  assert.match(page, /FAQPage/);
  assert.match(page, /HowTo/);
  assert.match(page, /application\/ld\+json/);
});

test('페이지에 쓰는 사진 파일이 public에 실제로 존재하고 alt가 있다', async () => {
  const content = await loadJson(huzentPath);
  const photos = [
    content.heroImage,
    ...content.gallery,
    ...content.process.steps.filter((step) => step.image).map((step) => step.image),
  ];
  assert.ok(photos.length >= 8, '사진 8장 이상');
  for (const photo of photos) {
    assert.match(photo.file, /^\/images\/huzent\/[a-z0-9-]+\.(jpg|png|webp)$/);
    assert.ok(photo.alt && photo.alt.length >= 10, `${photo.file} alt 설명 필요`);
    const abs = new URL(`../public${photo.file}`, import.meta.url);
    const stat = await readFile(abs);
    assert.ok(stat.length > 10000, `${photo.file} 파일 크기 확인`);
  }
  assert.equal(new Set(photos.map((p) => p.file)).size >= 8, true, '사진 중복 최소화');
});
