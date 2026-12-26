import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { CATCHTABLE_URL, NAVER_PLACE_URL, store } from '../data/store';
import logoImg from '../assets/logo.png';

export default function Reservation() {
  return (
    <section id="reservation" className="visit-draft-section">
      <div className="container">
        {/* Main VISIT Block */}
        <div className="visit-grid">
          {/* Headline & Action Buttons */}
          <div className="visit-left-content animate-fade-in-up">
            <span className="visit-label">매장 안내</span>
            <h2 className="visit-headline">
              산내돌짜장<br />
              오시는 길
            </h2>

            {/* CTA Buttons */}
            <div className="visit-actions">
              <a
                href={NAVER_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-naver-map"
              >
                <MapPin size={16} />
                <span>네이버 길찾기</span>
              </a>

              <a
                href={`tel:${store.phone}`}
                className="btn-call-inquiry"
              >
                <Phone size={16} />
                <span>전화 문의 {store.phone}</span>
              </a>
            </div>
          </div>

          {/* Info Table / List */}
          <div className="visit-right-info animate-fade-in-up">
            <div className="visit-info-list">
              <div className="visit-info-row">
                <span className="info-key">주소</span>
                <span className="info-val"><span className="visit-info-emphasis">{store.address}</span></span>
              </div>

              <div className="visit-info-row">
                <span className="info-key">오시는 길</span>
                <span className="info-val">대전역에서 차로 20분대</span>
              </div>

              <div className="visit-info-row">
                <span className="info-key">전화</span>
                <a href={`tel:${store.phone}`} className="info-val tel-link">{store.phone}</a>
              </div>

              <div className="visit-info-row">
                <span className="info-key">주차</span>
                <span className="info-val"><span className="visit-info-emphasis">주차 무료</span> (매장 전용 주차장과 식당 옆 골목길)</span>
              </div>

              <div className="visit-info-row">
                <span className="info-key">영업시간</span>
                <div className="info-val schedule-list">
                  <p>화~금 11:30~20:00</p>
                  <p>토·일·공휴일 11:00~20:00</p>
                  <p>브레이크타임 15:30~16:30 (주말 포함)</p>
                  <p>라스트오더 19:20</p>
                  <p className="highlight-holiday">매주 월요일 휴무 (공휴일·임시공휴일은 정상영업)</p>
                </div>
              </div>

              <div className="visit-info-row">
                <span className="info-key">예약 · 웨이팅</span>
                <div className="info-val waiting-desc">
                  <p><span className="visit-info-emphasis">단체 예약은 전화로 문의</span>해 주세요.</p>
                  <p>평일 11:30, 16:30</p>
                  <p>주말 11:00, 16:30</p>
                  <p>단체가 아니면 <span className="visit-info-emphasis">캐치테이블 웨이팅</span>을 이용해 주세요.</p>
                  <a href={CATCHTABLE_URL} target="_blank" rel="noopener noreferrer" className="waiting-link">캐치테이블 웨이팅 열기</a>
                  <p className="waiting-sub">캐치테이블 이용이 어려우시면 전화 주세요. 도와드리겠습니다.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Brand Logo & Slogan */}
        <div className="visit-footer-brand text-center animate-fade-in-up">
          <div className="footer-logo-box">
            <img src={logoImg} alt="산내돌짜장 로고" className="footer-logo-img" width="320" height="320" loading="lazy" />
          </div>
          <p className="footer-slogan-sub">대한민국 최초 한식 짜장면</p>
          <h3 className="footer-slogan-main">속이 편한 짜장, 산내돌짜장</h3>
          <p className="footer-copy" suppressHydrationWarning>&copy; {new Date().getFullYear()} 산내돌짜장. All Rights Reserved.</p>
        </div>
      </div>

      <style>{`
        .visit-draft-section {
          background-color: #1f1916;
          color: #fbf8f3;
          padding: 100px 0 60px 0;
          position: relative;
        }

        .visit-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 60px;
          align-items: flex-start;
          margin-bottom: 90px;
        }

        .visit-left-content {
          text-align: left;
        }

        .visit-label {
          font-size: 13.5px;
          font-weight: 800;
          color: #c5a880;
          letter-spacing: 1.8px;
          margin-bottom: 14px;
          display: inline-block;
        }

        .visit-headline {
          font-size: 46px;
          font-weight: 900;
          line-height: 1.25;
          color: #ffffff;
          letter-spacing: -1.2px;
          margin-bottom: 12px;
          word-break: keep-all;
        }


        /* Info List */
        .visit-info-list {
          display: flex;
          flex-direction: column;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }

        .visit-info-row {
          display: grid;
          grid-template-columns: 130px 1fr;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 14px;
          line-height: 1.6;
        }

        .info-key {
          font-weight: 700;
          color: #c5a880;
          letter-spacing: -0.2px;
        }

        .info-val {
          color: #e4dad1;
          letter-spacing: -0.2px;
        }

        .tel-link {
          color: #ffffff;
          font-weight: 700;
          text-decoration: none;
        }

        .tel-link:hover {
          color: #c5a880;
          text-decoration: underline;
        }

        .schedule-list p, .waiting-desc p {
          margin: 0 0 3px 0;
        }

        .highlight-holiday {
          color: #e07a5f;
          font-weight: 600;
        }

        .waiting-link {
          display: inline-flex;
          align-items: center;
          min-height: 44px;
          margin: 8px 0;
          padding: 0 20px;
          border: 1px solid rgba(255, 255, 255, 0.45);
          border-radius: 999px;
          color: #ffffff;
          font-size: 15px;
          font-weight: 700;
        }

        .waiting-sub {
          font-size: 13px;
          color: #a8998f;
          margin-top: 6px !important;
        }

        /* Action Buttons */
        .visit-actions {
          display: flex;
          gap: 14px;
          align-items: center;
          flex-wrap: wrap;
        }

        .btn-naver-map {
          background-color: #ffffff;
          color: #1f1916;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 12px 26px;
          border-radius: 30px;
          font-size: 14.5px;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
          transition: all 0.2s ease;
        }

        .btn-naver-map:hover {
          background-color: #ede4d7;
          transform: translateY(-2px);
        }

        .btn-call-inquiry {
          background-color: transparent;
          color: #ffffff;
          border: 1.5px solid rgba(255, 255, 255, 0.4);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 11px 22px;
          border-radius: 30px;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .btn-call-inquiry:hover {
          border-color: #c5a880;
          color: #c5a880;
          transform: translateY(-2px);
        }

        /* Footer Brand Center */
        .visit-footer-brand {
          padding-top: 40px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .footer-logo-box {
          margin-bottom: 16px;
        }

        .footer-logo-img {
          width: 72px;
          height: 72px;
          object-fit: cover;
          border-radius: 50%;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
        }

        .footer-slogan-sub {
          font-size: 13px;
          color: #e07a5f;
          font-weight: 700;
          letter-spacing: 0.5px;
          margin-bottom: 6px;
        }

        .footer-slogan-main {
          font-size: 22px;
          font-weight: 900;
          color: #ffffff;
          letter-spacing: -0.5px;
          margin-bottom: 20px;
        }

        .footer-copy {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.35);
          margin: 0;
        }

        @media (max-width: 1024px) {
          .visit-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .visit-headline {
            font-size: 36px;
          }
        }

        @media (max-width: 767px) {
          .visit-info-emphasis { font-weight: 700; }

          .visit-label {
            font-size: 14px;
            font-weight: 600;
            color: #c8795f;
            letter-spacing: 0;
            margin-bottom: 12px;
          }
          .visit-headline {
            margin-bottom: 16px;
            font-size: 28px;
            font-weight: 700;
            line-height: 1.35;
            letter-spacing: 0;
            overflow-wrap: normal;
            word-break: keep-all;
          }
          .visit-info-row {
            grid-template-columns: 1fr;
            gap: 6px;
            font-size: 15px;
          }
          .info-val {
            line-height: 1.65;
          }
          .visit-actions {
            flex-direction: column;
            width: 100%;
          }
          .btn-naver-map, .btn-call-inquiry {
            width: 100%;
            justify-content: center;
            min-height: 48px;
          }
        }

        .visit-left-content .visit-actions {
          margin-top: 24px;
        }
      `}</style>
    </section>
  );
}
