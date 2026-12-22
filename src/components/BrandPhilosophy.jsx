import React from 'react';

export default function BrandPhilosophy() {
  return (
    <section className="brand-philosophy-section" aria-labelledby="brand-philosophy-title">
      <div className="brand-philosophy-content container">
        <h2 id="brand-philosophy-title" className="brand-philosophy-label">산내돌짜장의 철학</h2>
       <img
  src="/images/brand-frame.webp"
  width="1800"
  height="600"
  loading="lazy"
  alt="천시일도 명전만리를 붓글씨로 쓴 액자"
  style={{
    display: 'block',
    width: '100%',
    maxWidth: '900px',
    height: 'auto',
    margin: '0 auto 16px',
  }}
/>
        <p className="brand-philosophy-korean">천시일도 명전만리</p>
        <p className="brand-philosophy-meaning">
          오랜 시간 한 길을 걸으면,{' '}<br className="brand-philosophy-break" />그 이름은 멀리 전해진다.<br />
          192시간을 기다려{' '}<br className="brand-philosophy-break" />짜장 소스를 만드는 이유입니다.
        </p>
      </div>

      <style>{`
        .brand-philosophy-section {
          padding: 38px 0 42px;
          background-color: #fbf8f3;
          border-top: 1px solid rgba(197, 168, 128, 0.28);
          border-bottom: 1px solid rgba(197, 168, 128, 0.28);
          text-align: center;
        }

        .brand-philosophy-content {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .brand-philosophy-hanja {
          margin: 0;
          color: #3b2c25;
          font-family: 'Noto Serif KR', 'Noto Sans KR', serif;
          font-size: clamp(32px, 3.2vw, 42px);
          font-weight: 750;
          line-height: 1.4;
          letter-spacing: 0.04em;
          white-space: nowrap;
        }

        .brand-philosophy-label {
          margin: 0 0 14px;
          color: #a24b33;
          font-size: 15px;
          font-weight: 700;
          line-height: 1.4;
          letter-spacing: 0;
        }

        .brand-philosophy-break { display: none; }

        .brand-philosophy-korean {
          margin: 4px 0 10px;
          color: #3b2c25;
          font-size: 20px;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .brand-philosophy-meaning {
          margin: 0;
          color: #55443b;
          font-size: 16px;
          line-height: 1.7;
          letter-spacing: -0.25px;
          word-break: keep-all;
        }

        @media (max-width: 767px) {
          .brand-philosophy-section {
            padding: 28px 0 32px;
          }

          .brand-philosophy-hanja {
            font-size: clamp(27px, 8vw, 35px);
            letter-spacing: 0.015em;
          }

          .brand-philosophy-korean {
            margin: 4px 0 8px;
            color: #3b2c25;
            font-size: 20px;
            font-weight: 700;
            line-height: 1.4;
            letter-spacing: 0;
          }

          .brand-philosophy-break { display: inline; }

          .brand-philosophy-meaning {
            color: #6B6259;
            font-size: 16px;
            font-weight: 400;
            line-height: 1.6;
            letter-spacing: 0;
            text-align: center;
            word-break: keep-all;
          }
        }
      `}</style>
    </section>
  );
}
