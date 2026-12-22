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
        </div>
      </div>

      <style>{`
        .hanok-space-section {
          background-color: #fbf8f3;
          padding: 0 0 100px;
        }

        .hanok-space-content {
          position: relative;
          width: calc(100% - 48px);
          max-width: 1152px;
          margin: 0 auto;
        }

        .hanok-space-image {
          display: block;
          width: 100%;
          height: 460px;
          object-fit: cover;
          object-position: 58% 63%;
        }

        /* 앞마당만 어둡게 하고, 건물과 하늘의 밝기는 그대로 둔다. */
        .hanok-space-copy {
          position: absolute;
          inset: auto 0 0;
          padding: 56px 24px 20px;
          background: linear-gradient(to top, rgba(25, 18, 14, 0.88), rgba(25, 18, 14, 0.66) 45%, transparent);
          text-align: center;
        }

        .hanok-space-copy h2 {
          margin: 0;
          color: #ffffff;
          font-size: 40px;
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -0.8px;
          word-break: keep-all;
        }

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
            padding: 36px 8px 14px;
          }

          .hanok-space-copy h2 {
            font-size: min(6.6vw, 30px);
            letter-spacing: -0.3px;
          }
        }
      `}</style>
    </section>
  );
}
