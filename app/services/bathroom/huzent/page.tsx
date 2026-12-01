import type { Metadata } from 'next';
import Link from 'next/link';
import content from '../../../../content/huzent.json';

const origin = 'https://saeronvent.co.kr';
const pathname = content.path;

export const metadata: Metadata = {
  title: '제주 휴젠뜨 설치 · 교체',
  description: content.description,
  keywords: ['제주 휴젠뜨', '휴젠뜨 설치', '힘펠 제주', '제주 욕실 환풍기 교체', '휴젠뜨 대리점', '휴젠뜨 렌탈'],
  alternates: { canonical: pathname },
  openGraph: {
    title: content.title,
    description: content.description,
    url: `${origin}${pathname}`,
    type: 'website',
    images: [{ url: content.heroImage.file, width: 1200, height: 1200, alt: content.heroImage.alt }],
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
  image: [`${origin}${content.heroImage.file}`, ...content.gallery.map((photo) => `${origin}${photo.file}`)],
};

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: '제주 욕실 휴젠뜨 설치 순서',
  description: content.process.note,
  step: content.process.steps.map((step, index) => ({
    '@type': 'HowToStep',
    position: index + 1,
    name: step.title,
    text: step.body,
    ...(step.image ? { image: `${origin}${step.image.file}` } : {}),
  })),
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

      <header className="content-hero huzent-hero">
        <div>
          <p className="eyebrow">JEJU HUZENT INSTALLATION</p>
          <h1>{content.h1}</h1>
          <p>{content.lead}</p>
          <div className="hero-actions">
            <a className="button primary" href="tel:15776706">1577-6706 상담 연결</a>
            <a className="button ghost" href={content.sources[0].href} target="_blank" rel="noreferrer">
              힘펠 대리점 조회 확인
            </a>
          </div>
        </div>
        <figure className="huzent-hero-photo">
          <img src={content.heroImage.file} alt={content.heroImage.alt} width={1200} height={1200} />
          <figcaption>제주 현장에서 시공한 욕실 복합환풍기</figcaption>
        </figure>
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

        <section className="long-copy">
          <h2>{content.context.heading}</h2>
          {content.context.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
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

        <section className="process-section">
          <h2>{content.process.heading}</h2>
          <p className="model-note">{content.process.note}</p>
          <ol className="process-list">
            {content.process.steps.map((step, index) => (
              <li key={step.title}>
                {step.image ? (
                  <img
                    src={step.image.file}
                    alt={step.image.alt}
                    loading="lazy"
                    width={800}
                    height={1067}
                    style={'position' in step.image ? { objectPosition: String(step.image.position) } : undefined}
                  />
                ) : null}
                <b>STEP {String(index + 1).padStart(2, '0')}</b>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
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

        <section className="gallery-section">
          <h2>제주 시공 현장</h2>
          <p className="model-note">{content.galleryNote}</p>
          <div className="gallery-grid">
            {content.gallery.map((photo) => (
              <figure key={photo.file}>
                <img src={photo.file} alt={photo.alt} loading="lazy" width={800} height={1067} />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="rental-section">
          <h2>{content.rental.heading}</h2>
          <p>{content.rental.intro}</p>
          <ul className="rental-list">
            {content.rental.plans.map((plan) => (
              <li key={`${plan.model}-${plan.term}`}>
                <strong>{plan.model}</strong>
                <span className="term">{plan.term}</span>
                <span className="normal">{plan.normal}</span>
                <span className="with-card">{plan.withCard}</span>
              </li>
            ))}
          </ul>
          <ul className="benefit-list">
            {content.rental.benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <p className="model-note">
            {content.rental.note}{' '}
            <a href={content.rental.source} target="_blank" rel="noreferrer">
              {content.rental.asOf} 자사 블로그 안내 원문 보기
            </a>
          </p>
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

        <section className="record-section">
          <h2>휴젠뜨 관련 자사 기록</h2>
          <p>새론 환기시스템 블로그에 직접 올린 휴젠뜨 시공·제품·렌탈 글입니다.</p>
          <ul className="record-list">
            {content.blogPosts.map((post) => (
              <li key={post.href}>
                <a href={post.href} target="_blank" rel="noreferrer">{post.title}</a>
                <time>{post.date}</time>
              </li>
            ))}
          </ul>
        </section>

        <aside>
          <strong>확인된 정보만 안내합니다.</strong>
          <p>
            대리점 등록 정보와 모델 라인업은 제조사 공식 페이지에서, 시공 순서와 렌탈 조건은 자사 블로그 기록에서 확인한
            내용입니다. 성능 수치와 후기는 임의로 만들지 않습니다.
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </article>
  );
}
