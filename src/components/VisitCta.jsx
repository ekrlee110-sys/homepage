import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { NAVER_PLACE_URL, visitStatus } from '../data/store';

// 읽다가 가고 싶어진 순간 바로 길찾기로 이어 주는 안내 상자.
export default function VisitCta({ title }) {
  // 만들어 둔 첫 화면과 어긋나지 않도록 지금 시각은 화면이 뜬 뒤에 계산한다.
  const [status, setStatus] = useState('월요일 휴무 · 마지막 주문 19:20');
  useEffect(() => {
    const update = () => setStatus(visitStatus());
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <aside className="visit-cta" aria-label="길찾기 안내">
      <div>
        <strong>{title}</strong>
        <span>{status}</span>
      </div>
      <a href={NAVER_PLACE_URL} target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden="true" />네이버 길찾기</a>
      <style>{`
        .visit-cta { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 28px; padding: 22px 26px; border-radius: 18px; background: #8c2d19; color: #ffffff; word-break: keep-all; }
        .visit-cta strong { display: block; font-size: 22px; font-weight: 800; line-height: 1.4; letter-spacing: -0.4px; text-wrap: balance; }
        .visit-cta span { display: block; margin-top: 4px; color: #ffe3bd; font-size: 16px; line-height: 1.5; }
        .visit-cta a { flex: none; display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 52px; padding: 0 26px; border-radius: 999px; background: #ffffff; color: #8c2d19; font-size: 17px; font-weight: 800; }
        @media (max-width: 767px) {
          .visit-cta { flex-direction: column; align-items: stretch; gap: 14px; margin-top: 16px; padding: 20px 16px; text-align: center; }
          .visit-cta strong { font-size: 20px; }
        }
      `}</style>
    </aside>
  );
}
