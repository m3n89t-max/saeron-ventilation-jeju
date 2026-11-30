import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';

const contentPath = new URL('../content/site-content.json', import.meta.url);

async function loadContent() {
  return JSON.parse(await readFile(contentPath, 'utf8'));
}

test('preserves every URL from the current 29-page sitemap', async () => {
  const pages = await loadContent();
  assert.equal(pages.length, 29);
  assert.equal(new Set(pages.map((page) => page.url)).size, 29);
  assert.ok(pages.some((page) => page.url.endsWith('/cases/school-kitchen')));
  assert.ok(pages.some((page) => page.url.endsWith('/cases/detached-house-erv')));
});

test('every preserved page has a title, description and one H1', async () => {
  const pages = await loadContent();
  for (const page of pages) {
    assert.ok(page.title, `${page.url} title`);
    assert.ok(page.description, `${page.url} description`);
    assert.equal(page.h1.length, 1, `${page.url} H1`);
  }
});
