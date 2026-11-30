import Link from 'next/link';

export default function NotFound() {
  return <section className="not-found"><p className="eyebrow">404</p><h1>요청하신 페이지를 찾을 수 없습니다.</h1><p>주소를 다시 확인하거나 홈페이지에서 필요한 서비스를 찾아보세요.</p><Link className="button primary" href="/">홈으로 돌아가기</Link></section>;
}
