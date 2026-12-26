import React from 'react';

export default function HanokSpace() {
  return (
    <section className="hanok-space-section" aria-labelledby="hanok-space-title">
      <div className="hanok-space-content">
        <img
          src="/images/hanok-warm.webp"
          width="1600"
          height="1200"
          loading="lazy"
          alt="산 아래 자리한 산내돌짜장 한옥 매장과 앞마당 주차장"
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
          height: auto;
          aspect-ratio: 9 / 5;
          object-fit: cover;
          object-position: 50% 72%;
        }

        /* 화단 끝선 아래의 앞마당만 어둡게 하고, 건물과 하늘의 밝기는 그대로 둔다. */
        .hanok-space-copy {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 68%, rgba(25, 18, 14, 0.64) 83%, rgba(25, 18, 14, 0.8));
          text-align: center;
        }

        /* 화단 끝선과 사진 아래 끝선의 가운데. 사진 비율이 고정이라 어느 화면에서나 같은 자리에 온다. */
        .hanok-space-copy h2 {
          position: absolute;
          top: 90%;
          left: 0;
          right: 0;
          transform: translateY(-50%);
          margin: 0;
          color: #ffffff;
          font-size: min(4.2vw, 48px);
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -0.8px;
          text-shadow: 0 1px 6px rgba(25, 18, 14, 0.55);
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
            aspect-ratio: 4 / 3;
            object-position: center;
          }

          .hanok-space-copy h2 {
            top: 88.6%;
            font-size: min(6.6vw, 44px);
            letter-spacing: -0.3px;
          }
        }
      `}</style>
    </section>
  );
}
