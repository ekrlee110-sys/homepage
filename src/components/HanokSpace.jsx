import React from 'react';

export default function HanokSpace() {
  return (
    <section className="hanok-space-section" aria-labelledby="hanok-space-title">
      <div className="hanok-space-content">
        <img
          src="/images/hanok.webp"
          loading="lazy"
          alt="푸른 산을 배경으로 한 산내돌짜장 한옥 매장 전경"
          className="hanok-space-image"
        />
        <div className="hanok-space-copy">
          <h2 id="hanok-space-title">한옥에서 즐기는 한식 돌짜장</h2>
          <p>가까운 자연에서{' '}<br className="hanok-space-break" />속이 편한 짜장을 여유 있게 드셔 보세요.</p>
        </div>
      </div>

      <style>{`
        .hanok-space-section {
          background-color: #fbf8f3;
          padding: 0 0 100px;
        }

        .hanok-space-content {
          width: calc(100% - 48px);
          max-width: 1152px;
          margin: 0 auto;
        }

        .hanok-space-image {
          display: block;
          width: 100%;
          height: 460px;
          object-fit: cover;
          object-position: 58% 56%;
        }

        .hanok-space-copy {
          padding-top: 24px;
          text-align: center;
        }

        .hanok-space-copy h2 {
          margin: 0 0 8px;
          color: #2b1e16;
          font-size: 34px;
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -0.8px;
          word-break: keep-all;
        }

        .hanok-space-copy p {
          margin: 0;
          color: #55443b;
          font-size: 17px;
          line-height: 1.6;
          letter-spacing: -0.3px;
          word-break: keep-all;
        }

        .hanok-space-break { display: none; }

        @media (max-width: 767px) {
          .hanok-space-section {
            padding-bottom: 60px;
          }

          .hanok-space-content {
            width: calc(100% - 40px);
          }

          .hanok-space-image {
            height: auto;
            aspect-ratio: 4 / 3;
          }

          .hanok-space-copy {
            padding-top: 16px;
          }

          .hanok-space-copy h2 {
            margin-bottom: 6px;
            font-size: 23px;
            letter-spacing: -0.3px;
          }

          .hanok-space-copy p {
            font-size: 16px;
          }

          .hanok-space-break { display: inline; }
        }
      `}</style>
    </section>
  );
}
