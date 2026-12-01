import type { Metadata } from 'next';
import Link from 'next/link';
import content from '../../../../content/huzent.json';

const origin = 'https://saeronvent.co.kr';
const pathname = content.path;

export const metadata: Metadata = {
  title: '제주 휴젠뜨 설치 · 교체',
  description: content.description,
  keywords: ['제주 휴젠뜨', '휴젠뜨 설치', '힘펠 제주', '제주 욕실 환풍기 교체', '휴젠뜨 대리점'],
  alternates: { canonical: pathname },
  openGraph: {
    title: content.title,
    description: content.description,
    url: `${origin}${pathname}`,
    type: 'website',
    images: [{ url: '/images/installation.png', width: 1200, height: 630, alt: '새론 환기시스템 환기설비 시공 현장' }],
  },
  twitter: { card: 'summary_large_image', title: content.title, description: content.description },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: '제주 휴젠뜨(힘펠 욕실 복합환풍기) 설치·교체',
  serviceType: '욕실 복합환풍기 설치 및 교체',
  description: content.description,
  provider: { '@id': `${origin}/#company` },
  areaServed: { '@type': 'AdministrativeArea', name: '제주특별자치도' },
  url: `${origin}${pathname}`,
  brand: { '@type': 'Brand', name: '휴젠뜨' },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: content.faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: '홈', item: origin },
    { '@type': 'ListItem', position: 2, name: '욕실 환기', item: `${origin}/services/bathroom` },
    { '@type': 'ListItem', position: 3, name: '제주 휴젠뜨 설치', item: `${origin}${pathname}` },
  ],
};

export default function HuzentPage() {
  return (
    <article className="content-page">
      <nav className="breadcrumbs" aria-label="현재 위치">
        <Link href="/">홈</Link>
        <span>›</span>
        <Link href="/services/bathroom">욕실 환기</Link>
        <span>›</span>
        <span>제주 휴젠뜨 설치</span>
      </nav>

      <header className="content-hero">
        <p className="eyebrow">JEJU HUZENT INSTALLATION</p>
        <h1>{content.h1}</h1>
        <p>{content.lead}</p>
        <div className="hero-actions">
          <a className="button primary" href="tel:15776706">1577-6706 상담 연결</a>
          <a className="button ghost" href={content.sources[0].href} target="_blank" rel="noreferrer">
            힘펠 대리점 조회 확인
          </a>
        </div>
      </header>

      <div className="content-body">
        <section>
          <h2>{content.verified.heading}</h2>
          {content.verified.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <dl className="fact-list">
            <div>
              <dt>상호</dt>
              <dd>주식회사 새론 (새론 환기시스템)</dd>
            </div>
            <div>
              <dt>주소</dt>
              <dd>제주시 애조로 1840</dd>
            </div>
            <div>
              <dt>전화</dt>
              <dd><a href="tel:15776706">1577-6706</a></dd>
            </div>
            <div>
              <dt>힘펠 대리점 취급 구분</dt>
              <dd>판매 · 설치</dd>
            </div>
          </dl>
        </section>

        <section className="model-section">
          <h2>상담 가능한 휴젠뜨 모델</h2>
          <ul className="model-list">
            {content.models.map((model) => (
              <li key={model.code}>
                <strong>{model.name}</strong>
                <code>{model.code}</code>
                <span>{model.note}</span>
              </li>
            ))}
          </ul>
          <p className="model-note">{content.modelsNote}</p>
        </section>

        <section>
          <h2>{content.checks.heading}</h2>
        </section>
        <section className="topic-grid">
          {content.checks.items.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </article>
          ))}
        </section>

        <section className="long-copy">
          <h2>{content.area.heading}</h2>
          {content.area.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p>
            <Link href="/services/ventilation">주택·상가 환기 안내</Link>
            {' · '}
            <Link href="/services/maintenance">유지관리 안내</Link>
            {' · '}
            <Link href="/services/bathroom">욕실 환기 안내</Link>
          </p>
        </section>

        <section className="faq huzent-faq">
          <h2>자주 묻는 질문</h2>
          {content.faq.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </section>

        <aside>
          <strong>확인된 정보만 안내합니다.</strong>
          <p>
            대리점 등록 정보와 모델 라인업은 아래 제조사 공식 페이지에서 확인한 내용입니다. 설치비·성능 수치·후기는 임의로
            만들지 않습니다.
          </p>
          <ul className="source-list">
            {content.sources.map((source) => (
              <li key={source.href}>
                <a href={source.href} target="_blank" rel="noreferrer">{source.label}</a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <section className="page-cta">
        <h2>욕실 천장 사진과 기존 환풍기 모델명을 준비해 주세요.</h2>
        <p>주소와 건물 유형까지 알려주시면 설치 가능 여부를 더 빠르게 확인할 수 있습니다.</p>
        <a href="tel:15776706">1577-6706 →</a>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </article>
  );
}
