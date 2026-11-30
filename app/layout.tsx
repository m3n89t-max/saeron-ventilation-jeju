import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

const origin = 'https://saeronvent.co.kr';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: '새론 환기시스템 | 제주 주택·상가 환기설비', template: '%s | 새론 환기시스템' },
  description: '제주 주택·상가 전열교환기, 욕실 환기, 노후 환기설비 교체와 필터 유지관리 상담.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    siteName: '새론 환기시스템',
    title: '새론 환기시스템 | 제주 주택·상가 환기설비',
    description: '제주 주택·상가 전열교환기와 환풍기 설치·교체·유지관리 상담.',
    url: origin,
    images: [{ url: '/images/installation.png', width: 1200, height: 630, alt: '새론 환기시스템 환기설비 시공 현장' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/saeron-logo.png' },
};

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  '@id': `${origin}/#company`,
  name: '새론 환기시스템',
  url: origin,
  telephone: '1577-6706',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '애조로 1840',
    addressLocality: '제주시',
    addressRegion: '제주특별자치도',
    addressCountry: 'KR',
  },
  areaServed: { '@type': 'AdministrativeArea', name: '제주특별자치도' },
  openingHours: 'Mo-Fr 08:00-18:00',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <a className="skip-link" href="#main">본문으로 바로가기</a>
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/">
              <img src="/saeron-logo.png" alt="" width="54" height="54" />
              <span><strong>SAERON VENTILATION</strong><small>새론 환기시스템</small></span>
            </Link>
            <nav aria-label="주요 메뉴">
              <Link href="/services/ventilation">주택·상가 환기</Link>
              <Link href="/services/bathroom">욕실 환기</Link>
              <Link href="/services/maintenance">유지관리</Link>
              <Link href="/cases">시공 사례</Link>
              <Link href="/faq">자주 묻는 질문</Link>
            </nav>
            <a className="header-call" href="tel:15776706">1577-6706</a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="footer-grid">
            <div><strong>새론 환기시스템</strong><p>제주 주택·상가 환기설비 설치 · 교체 · 유지관리</p></div>
            <div><p>제주시 애조로 1840</p><p><a href="tel:15776706">1577-6706</a> · 평일 08:00–18:00</p></div>
          </div>
          <p className="copyright">© 2026 새론 환기시스템</p>
        </footer>
        <a className="floating-call" href="tel:15776706" aria-label="새론 환기시스템 전화 상담">전화 상담</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      </body>
    </html>
  );
}
