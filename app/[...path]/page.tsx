import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPage, pages, pathFor, sourceLink } from '../../lib/content';

const origin = 'https://saeronvent.co.kr';

type Params = Promise<{ path: string[] }>;

export function generateStaticParams() {
  return pages
    .filter((page) => pathFor(page) !== '/')
    .map((page) => ({ path: pathFor(page).slice(1).split('/') }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { path } = await params;
  const pathname = `/${path.join('/')}`;
  const page = getPage(pathname);
  if (!page) return {};
  const title = page.title.replace(/\s*\|\s*새론 환기시스템.*$/, '');
  return {
    title,
    description: page.description,
    alternates: { canonical: pathname },
    openGraph: {
      title,
      description: page.description,
      url: `${origin}${pathname}`,
      type: pathname.startsWith('/cases/') ? 'article' : 'website',
      images: [{ url: '/images/installation.png', width: 1200, height: 630, alt: `${page.h1[0]} - 새론 환기시스템` }],
    },
    twitter: { card: 'summary_large_image', title, description: page.description },
  };
}

function uniqueTexts(items: string[]) {
  return [...new Set(items.map((item) => item.replace(/\s+/g, ' ').trim()).filter(Boolean))];
}

export default async function PreservedRoutePage({ params }: { params: Params }) {
  const { path } = await params;
  const pathname = `/${path.join('/')}`;
  const page = getPage(pathname);
  if (!page) notFound();

  const isCase = pathname.startsWith('/cases/');
  const isService = pathname.startsWith('/services/');
  const source = sourceLink(page);
  const paragraphs = uniqueTexts(page.paragraphs).filter((text) => text !== '제주 현장에서 기록한 경험을 바탕으로 필요한 정보를 안내합니다.');
  const headings = uniqueTexts(page.headings).slice(0, 12);
  const schema = isCase ? {
    '@context': 'https://schema.org', '@type': 'Article', headline: page.h1[0], description: paragraphs[0] || page.description,
    mainEntityOfPage: `${origin}${pathname}`, author: { '@id': `${origin}/#company` }, publisher: { '@id': `${origin}/#company` },
  } : isService ? {
    '@context': 'https://schema.org', '@type': 'Service', name: page.h1[0], description: paragraphs[0] || page.description,
    provider: { '@id': `${origin}/#company` }, areaServed: '제주특별자치도', url: `${origin}${pathname}`,
  } : null;

  return (
    <article className={`content-page ${isCase ? 'case-page' : ''}`}>
      <nav className="breadcrumbs" aria-label="현재 위치"><Link href="/">홈</Link><span>›</span><span>{page.h1[0]}</span></nav>
      <header className="content-hero">
        <p className="eyebrow">{isCase ? 'VERIFIED FIELD RECORD' : isService ? 'JEJU VENTILATION SERVICE' : 'SAERON VENTILATION'}</p>
        <h1>{page.h1[0]}</h1>
        <p>{paragraphs[0] || page.description}</p>
        <div className="hero-actions"><a className="button primary" href="tel:15776706">1577-6706 상담 연결</a>{source && <a className="button ghost" href={source.href} target="_blank" rel="noreferrer">원문 기록 보기</a>}</div>
      </header>

      <div className="content-body">
        {isCase ? (
          <>
            <section><h2>{headings[0] || '현장 기록'}</h2>{paragraphs.slice(1).map((text) => <p key={text}>{text}</p>)}</section>
            <aside><strong>확인된 기록만 안내합니다.</strong><p>공개된 원문에서 확인되는 시설과 작업 유형만 요약했습니다. 성능 수치·가격·후기는 임의로 만들지 않습니다.</p></aside>
          </>
        ) : (
          <>
            {headings.length > 0 && <section className="topic-grid">{headings.map((heading, index) => <article key={heading}><span>{String(index + 1).padStart(2, '0')}</span><h2>{heading}</h2><p>{paragraphs[index + 1] || '현장 조건과 기존 설비를 확인한 뒤 상담 범위를 안내합니다.'}</p></article>)}</section>}
            {paragraphs.slice(headings.length + 1).length > 0 && <section className="long-copy">{paragraphs.slice(headings.length + 1).map((text) => <p key={text}>{text}</p>)}</section>}
          </>
        )}
      </div>

      {pathname === '/services/bathroom' && (
        <div className="related-link">
          <strong>휴젠뜨(힘펠 욕실 복합환풍기) 설치를 찾으시나요?</strong>
          <p>제주 지역 설치 상담, 모델 라인업, 설치 전 확인 사항을 따로 정리했습니다.</p>
          <Link href="/services/bathroom/huzent">제주 휴젠뜨 설치 · 교체 안내 →</Link>
        </div>
      )}

      <section className="page-cta"><h2>현장 사진과 장비 모델명을 준비해 주세요.</h2><p>주소와 공간 용도까지 알려주시면 상담이 빨라집니다.</p><a href="tel:15776706">1577-6706 →</a></section>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
    </article>
  );
}
