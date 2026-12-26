import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { NAVER_PLACE_URL, heroNotice } from '../data/store';

export default function Hero() {
  // 만들어 둔 첫 화면과 어긋나지 않도록 날짜가 지났는지는 화면이 뜬 뒤에 확인한다.
  const [showNotice, setShowNotice] = useState(Boolean(heroNotice));
  useEffect(() => {
    if (!heroNotice) return undefined;
    const update = () => setShowNotice(Date.now() < Date.parse(heroNotice.until));
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-draft-section">
      <div className="hero-draft-container container">
        {/* Left Text Content */}
        <div className="hero-left-content">
          {showNotice && (
            <div className="hero-notice">
              <img src={heroNotice.image} alt={heroNotice.imageAlt} width="1200" height="760" />
              <p><strong>{heroNotice.title}</strong> <span>{heroNotice.detail}</span></p>
            </div>
          )}
          <p className="hero-tagline">대전 동구 한옥 짜장면집, 산내돌짜장</p>
          <h1 className="hero-headline">
            짜장면을<br />
            <span className="hero-headline-emphasis">묵은지에 싸</span> 먹습니다
          </h1>

          <p className="hero-narrative">
            뜨거운 돌판 짜장에 갈빗살과 파채를 올려<br />
            개운한 묵은지에 푸짐하게 쌈 싸 드시면,
            <strong className="hero-wow">“아, 이래서<br />싸 먹는 한식 짜장면이구나!”</strong>
          </p>

          <ul className="hero-facts">
            <li>국내산 배추로 담근 맛깔난 김치를<br />듬뿍 넣어 반죽한 김치부침개 <strong>0원</strong></li>
            <li>상황버섯차·강냉이·원두커피 <strong>0원</strong></li>
            <li>만인산 자연휴양림·상소동 산림욕장에서<br />차로 <strong>5분</strong> · 주차 <strong>무료</strong></li>
          </ul>

          {/* CTA Buttons */}
          <div className="hero-cta-buttons">
            <a href="#menu-board" className="hero-btn-dark">
              메뉴판과 가격 보기
            </a>
            <a 
              href={NAVER_PLACE_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              className="hero-btn-outline hero-btn-map"
            >
              <MapPin size={16} />
              <span>네이버 길찾기</span>
            </a>
          </div>
        </div>

        {/* Right Photo Space */}
        <div className="hero-right-visual">
          <div className="main-photo-card">
            <div className="photo-image-container">
              <img 
                src="/images/menu-mugeunji.webp"
                alt="돌판에 담긴 산내돌짜장과 개운한 묵은지 찜"
                width="1200"
                height="1200"
                fetchPriority="high"
                className="main-food-img"
                style={{ objectPosition: 'center 51%' }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-draft-section {
          background-color: #fbf8f3;
          padding: 220px 0 80px 0;
          position: relative;
          min-height: 0;
          display: flex;
          align-items: center;
        }

        .hero-draft-container {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          gap: 50px;
          align-items: center;
        }

        .hero-left-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
        }

        .hero-headline {
          font-size: clamp(34px, 3.8vw, 54px);
          font-weight: 900;
          line-height: 1.25;
          color: #2b1e16;
          letter-spacing: -1.2px;
          margin-bottom: 24px;
          word-break: keep-all;
        }

        .hero-headline-emphasis {
          color: #a24b33;
          font-weight: 900;
        }

        .hero-narrative {
          font-size: 16px;
          line-height: 1.68;
          color: #55443b;
          margin-bottom: 32px;
          letter-spacing: -0.3px;
        }

        .hero-notice {
          width: 100%;
          max-width: 520px;
          margin: 0 0 18px;
          border-radius: 16px;
          overflow: hidden;
          text-align: center;
          background: #8c2d19;
          color: #ffffff;
          font-size: 16px;
          line-height: 1.5;
          word-break: keep-all;
        }
        .hero-notice img { display: block; width: 100%; height: auto; }
        .hero-notice p { margin: 0; padding: 11px 14px; }
        .hero-notice strong, .hero-notice span { display: block; }

        .hero-tagline {
          margin: 0 0 12px;
          color: var(--brand-card-accent);
          font-size: 17px;
          font-weight: 700;
          line-height: 1.5;
          word-break: keep-all;
        }

        .hero-facts {
          display: grid;
          gap: 8px;
          margin: 0 0 30px;
          padding: 16px 20px;
          border-radius: 16px;
          background: #f3eadd;
          color: #3f3028;
          font-size: 16px;
          line-height: 1.5;
          list-style: none;
          word-break: keep-all;
        }
        .hero-facts strong { color: #8c2d19; font-weight: 700; }

        .hero-narrative strong {
          color: #2b1e16;
          font-weight: 600;
        }

        .hero-narrative .hero-wow {
          display: block;
          margin-top: 6px;
          color: #a3271a;
          font-family: 'Noto Serif KR', 'Nanum Myeongjo', Batang, serif;
          font-size: clamp(20px, 6.6vw, 30px);
          white-space: nowrap;
          font-weight: 700;
          line-height: 1.4;
        }

        .hero-cta-buttons {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
        }

        .hero-cta-buttons a { white-space: nowrap; }

        .hero-btn-dark {
          background-color: #1f1916;
          color: #ffffff;
          font-size: 15px;
          font-weight: 700;
          padding: 13px 26px;
          border-radius: 25px;
          border: 1.5px solid #1f1916;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 12px rgba(31, 25, 22, 0.15);
        }

        .hero-btn-dark:hover {
          background-color: #3b2c25;
          border-color: #3b2c25;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(31, 25, 22, 0.22);
        }

        .hero-btn-outline {
          background-color: #fbf8f3;
          color: #1f1916;
          font-size: 15px;
          font-weight: 700;
          padding: 12px 24px;
          border-radius: 25px;
          border: 1.5px solid #1f1916;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .hero-btn-outline:hover {
          background-color: #ede4d7;
          transform: translateY(-2px);
        }

        /* Right Main Photo Card */
        .hero-right-visual {
          display: flex;
          justify-content: center;
          width: 100%;
        }

        .main-photo-card {
          width: 100%;
          max-width: 480px;
          background: #f0e7da;
          padding: 12px;
          border-radius: 28px;
          box-shadow: 0 20px 45px rgba(43, 30, 22, 0.1);
          border: 1px solid rgba(197, 168, 128, 0.4);
          transition: transform 0.3s ease;
        }

        .main-photo-card:hover {
          transform: translateY(-4px);
        }

        .photo-image-container {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          background-color: #2b1e16;
          aspect-ratio: 4/3.4;
        }

        .main-food-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: none;
        }

        .hero-headline { animation: heroReveal 0.7s ease-out 0.18s both; }
        .hero-tagline { animation: heroReveal 0.7s ease-out 0.1s both; }
        .hero-narrative, .hero-facts { animation: heroReveal 0.7s ease-out 0.35s both; }
        .hero-cta-buttons { animation: heroReveal 0.7s ease-out 0.5s both; }
        .hero-right-visual { animation: heroReveal 0.8s ease-out 0.25s both; }

        @keyframes heroReveal {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes heroImageBreathe {
          from { transform: scale(1); }
          to { transform: scale(1.045); }
        }

        @media (max-width: 767px), (prefers-reduced-motion: reduce) {
          .main-food-img { animation: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-tagline, .hero-headline, .hero-narrative, .hero-facts,
          .hero-cta-buttons, .hero-right-visual { animation: none; }
        }

        @media (max-width: 767px) {
          .hero-draft-section {
            min-height: 0;
            padding: 204px 0 36px;
          }

          .hero-draft-container {
            grid-template-columns: minmax(0, 1fr);
            gap: 24px;
          }

          .hero-left-content,
          .hero-right-visual {
            width: 100%;
            min-width: 0;
          }

          .hero-headline {
            margin-bottom: 14px;
            font-size: 32px;
            font-weight: 700;
            line-height: 1.35;
            letter-spacing: 0;
            word-break: keep-all;
          }
          .hero-headline-emphasis { font-weight: inherit; }

          .hero-left-content {
            align-items: center;
            text-align: center;
          }

          .hero-narrative {
            width: 100%;
            margin: 0 0 16px;
            color: #55443b;
            font-size: 16px;
            font-weight: 400;
            line-height: 1.65;
            letter-spacing: 0;
            text-align: center;
            word-break: keep-all;
            overflow-wrap: normal;
          }

          .hero-notice { max-width: none; margin-bottom: 14px; }
          .hero-tagline { margin-bottom: 8px; font-size: 16px; }
          .hero-facts { width: 100%; margin-bottom: 20px; padding: 14px 12px; font-size: clamp(14px, 4vw, 16px); }

          .hero-cta-buttons {
            justify-content: center;
          }

          .hero-btn-dark,
          .hero-btn-outline {
            min-height: 48px;
            justify-content: center;
          }

          .hero-right-visual {
            display: block;
          }

          .main-photo-card {
            width: 100%;
            max-width: none;
            padding: 8px;
            border-radius: 20px;
          }

          .photo-image-container {
            aspect-ratio: 4 / 3;
            border-radius: 14px;
          }

          .main-food-img {
            object-position: center 51%;
          }
        }

        @media (max-width: 420px) {
          .hero-cta-buttons {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
            width: 100%;
          }

          .hero-btn-dark,
          .hero-btn-outline {
            width: 100%;
            padding-left: 6px;
            padding-right: 6px;
          }

        }

        @media (max-width: 350px) {
          .hero-btn-dark,
          .hero-btn-outline { font-size: 14px; }
        }

        .photo-caption-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(20, 14, 11, 0.88) 0%, rgba(20, 14, 11, 0.5) 60%, transparent 100%);
          padding: 24px 20px 18px 20px;
          color: #ffffff;
        }

        .photo-tag {
          font-size: 11px;
          font-weight: 700;
          background-color: #c5a880;
          color: #1f1916;
          padding: 3px 9px;
          border-radius: 10px;
          display: inline-block;
          margin-bottom: 6px;
          letter-spacing: 0.3px;
        }

        .photo-title {
          font-size: 17px;
          font-weight: 700;
          margin-bottom: 3px;
          color: #ffffff;
          letter-spacing: -0.3px;
        }

        .photo-desc {
          font-size: 12.5px;
          opacity: 0.85;
          margin: 0;
          letter-spacing: -0.2px;
        }

      `}</style>
    </section>
  );
}
