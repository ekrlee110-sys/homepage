import React, { useEffect, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { NAVER_PLACE_URL, store } from '../data/store';

// 휴대폰 화면 아래에 떠 있는 버튼. 같은 버튼이 있는 '오시는 길' 구간에서는 숨긴다.
export default function MobileContactBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const visitSection = document.getElementById('reservation');
    if (!visitSection || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting));
    observer.observe(visitSection);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`contact-bar ${hidden ? 'contact-bar-hidden' : ''}`} aria-label="전화와 길찾기">
      <a href={`tel:${store.phone}`} className="contact-bar-btn contact-bar-call">
        <Phone size={18} aria-hidden="true" />
        <span>전화</span>
      </a>
      <a href={NAVER_PLACE_URL} target="_blank" rel="noopener noreferrer" className="contact-bar-btn contact-bar-map">
        <MapPin size={18} aria-hidden="true" />
        <span>길찾기</span>
      </a>

      <style>{`
        .contact-bar { display: none; }

        @media (max-width: 767px) {
          .contact-bar {
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 90;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            padding: 8px max(16px, env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
            background: #fbf8f3;
            border-top: 1px solid #e4d9cb;
            box-shadow: 0 -4px 16px rgba(43, 30, 22, 0.08);
            transition: transform 0.2s ease, visibility 0.2s;
          }
          .contact-bar-hidden {
            transform: translateY(110%);
            visibility: hidden;
          }
          .contact-bar-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            min-height: 48px;
            border: 1px solid #1f1916;
            border-radius: 24px;
            font-size: 16px;
            font-weight: 700;
            text-decoration: none;
          }
          .contact-bar-call { background: #1f1916; color: #ffffff; }
          .contact-bar-map { background: #ffffff; color: #1f1916; }
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-bar { transition: none; }
        }
      `}</style>
    </nav>
  );
}
