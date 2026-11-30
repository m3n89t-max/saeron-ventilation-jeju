import Image from 'next/image';
import Link from 'next/link';
import { b2cCases, pathFor } from '../lib/content';

const services = [
  { n: '01', title: '전열교환기·공기순환기', text: '단독주택, 다세대주택, 원룸과 상가의 공간 조건·기존 덕트·점검구를 확인해 설치와 교체 범위를 정합니다.', href: '/services/ventilation' },
  { n: '02', title: '욕실 환기', text: '기존 환풍기, 천장 공간, 배기 덕트와 전원 조건을 확인하고 제주 현장에 맞는 제품군을 안내합니다.', href: '/services/bathroom' },
  { n: '03', title: '노후 설비 교체', text: '오래 사용한 환기설비의 모델과 상태를 확인해 교체 가능 범위와 필요한 현장 작업을 안내합니다.', href: '/cases/aged-erv-replacement' },
  { n: '04', title: '필터 교체·유지관리', text: '장비별 제조사 지침과 실제 오염 상태에 맞춰 필터 교체와 내부 관리 범위를 상담합니다.', href: '/services/maintenance' },
];

const faq = [
  ['제주 어디까지 설치 상담이 가능한가요?', '제주시·서귀포시 등 제주 전 지역을 대상으로 상담합니다. 정확한 주소와 현장 조건에 따라 방문 일정과 작업 범위를 안내합니다.'],
  ['전열교환기 교체 비용은 어떻게 정해지나요?', '장비 종류, 기존 덕트 상태, 설치 공간, 타공과 전기 작업 여부에 따라 달라집니다. 모델명과 현장 사진을 준비해 주세요.'],
  ['필터는 몇 개월마다 교체해야 하나요?', '모든 제품에 같은 주기를 적용하지 않습니다. 제품 설명서의 권장 주기와 사용 환경, 실제 오염 상태를 함께 확인해야 합니다.'],
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">JEJU HOME &amp; SHOP VENTILATION</p>
          <h1><span>제주의 집과 상가에</span><span>제대로 흐르는</span><span>공기를 만듭니다.</span></h1>
          <p className="hero-lead">주택·원룸·상가의 환기설비를 현장에서 확인하고, <span className="no-break">전열교환기와</span> 욕실 환기 설치부터 노후 장비 교체·필터 관리까지 이어갑니다.</p>
          <div className="hero-actions">
            <a className="button primary" href="tel:15776706">1577-6706 상담 연결</a>
            <Link className="button ghost" href="/cases">실제 시공 사례</Link>
          </div>
          <dl className="hero-facts">
            <div><dt>서비스 지역</dt><dd>제주 전 지역</dd></div>
            <div><dt>주요 업무</dt><dd>설치 · 교체 · 관리</dd></div>
            <div><dt>상담 시간</dt><dd>평일 08–18시</dd></div>
          </dl>
        </div>
        <div className="hero-visual">
          <Image src="/images/installation.png" alt="제주 주택·상가 환기설비 시공 현장" fill priority sizes="(max-width: 900px) 100vw, 46vw" />
          <span>현장 확인 → 설비 선정 → 설치·교체 → 작동 확인</span>
        </div>
      </section>

      <section className="section intro">
        <div><p className="eyebrow">WHAT WE DO</p><h2>제품보다 먼저<br />공간의 조건을 봅니다.</h2></div>
        <p>주소와 공간 용도, 기존 장비 모델명, 천장·점검구·덕트 주변 사진이 있으면 상담이 빨라집니다. 최종 제품과 비용은 현장 조건을 확인한 견적을 기준으로 안내합니다.</p>
      </section>

      <section className="service-grid section" aria-label="주요 서비스">
        {services.map((service) => (
          <Link key={service.n} href={service.href} className="service-card">
            <span>{service.n}</span><h3>{service.title}</h3><p>{service.text}</p><strong>자세히 보기 →</strong>
          </Link>
        ))}
      </section>

      <section className="case-section section">
        <div className="section-heading"><div><p className="eyebrow">RESIDENTIAL &amp; SHOP RECORDS</p><h2>집과 상가의 실제 현장 기록</h2></div><Link href="/cases">전체 사례 보기 →</Link></div>
        <div className="case-grid">
          {b2cCases.map((item, index) => (
            <Link className="case-card" href={pathFor(item)} key={item.url}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{item.h1[0]}</h3>
              <p>{item.paragraphs[0]}</p>
              <strong>현장 기록 확인 →</strong>
            </Link>
          ))}
        </div>
        <p className="archive-note">학교·병원·공공시설 기록은 삭제하지 않고 <Link href="/cases">전체 시공사례</Link>에서 별도로 확인할 수 있습니다.</p>
      </section>

      <section className="prepare section">
        <p className="eyebrow">BEFORE THE VISIT</p><h2>상담이 빨라지는 세 가지 준비</h2>
        <div><article><b>01</b><h3>설치할 공간</h3><p>주소와 주택·상가 등 공간 용도를 알려주세요.</p></article><article><b>02</b><h3>기존 장비 정보</h3><p>모델명이 보이는 사진을 준비해 주세요.</p></article><article><b>03</b><h3>현장 사진</h3><p>천장, 점검구, 덕트 주변을 찍어주세요.</p></article></div>
      </section>

      <section className="faq section">
        <div className="section-heading"><div><p className="eyebrow">QUICK ANSWERS</p><h2>주택·상가 상담 전 자주 묻는 질문</h2></div><Link href="/faq">질문 전체 보기 →</Link></div>
        {faq.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>

      <section className="cta">
        <p className="eyebrow">JEJU · SAERON VENTILATION</p><h2>지금 공간의 환기 상태를<br />함께 확인해 보세요.</h2><a href="tel:15776706">1577-6706 →</a><p>평일 08:00–18:00 · 주말·공휴일 사전 예약</p>
      </section>
    </>
  );
}
