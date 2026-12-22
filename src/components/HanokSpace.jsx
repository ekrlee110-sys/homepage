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
          <h2 id="hanok-space-title"><span>한옥에서 즐기는</span> <span>속이 편한 한식 돌짜장</span></h2>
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
          margin: 0;
          color: #2b1e16;
          font-size: 34px;
          font-weight: 800;
          line-height: 1.35;
          letter-spacing: -0.8px;
          word-break: keep-all;
        }

        /* 줄이 나뉘면 '한옥에서 즐기는' 뒤에서만 나뉜다. */
        .hanok-space-copy h2 span { display: inline-block; }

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
            font-size: min(5.6vw, 23px);
            letter-spacing: -0.4px;
          }
        }
      `}</style>
    </section>
  );
}
