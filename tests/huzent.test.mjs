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

test('가격·설치비·소요시간 같은 미확인 수치를 본문에 넣지 않는다', async () => {
  const raw = await readFile(huzentPath, 'utf8');
  const forbidden = [/\d{1,3},\d{3}\s*원/, /설치비\s*\d/, /\d+\s*만\s*원/, /타공\s*\d{3}/];
  for (const pattern of forbidden) {
    assert.equal(pattern.test(raw), false, `미확인 수치 패턴 발견: ${pattern}`);
  }
});

test('출처 링크는 힘펠 공식 도메인을 가리킨다', async () => {
  const content = await loadJson(huzentPath);
  assert.ok(content.sources.length >= 2);
  for (const source of content.sources) {
    assert.match(source.href, /^https:\/\/(www\.)?himpel(mall)?\.(com|co\.kr)\//);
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

test('전용 페이지 파일이 FAQPage JSON-LD를 포함한다', async () => {
  const page = await readFile(pagePath, 'utf8');
  assert.match(page, /FAQPage/);
  assert.match(page, /application\/ld\+json/);
});
