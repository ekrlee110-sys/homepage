import React from 'react';

// 만드는 순서대로 놓는다: 육수, 숙성, 기름, 조리, 그리고 만드는 사람.
const reasons = [
  {
    id: 'broth',
    title: <><span className="promise-title-emphasis">9시간</span> 달인 상황버섯 육수</>,
    image: '/images/craft-broth.webp',
    imageAlt: '큰 솥에서 상황버섯을 달이는 모습',
    desc: [
      <>상황버섯을 <span className="promise-desc-emphasis">3시간씩 세 번</span>, 총 9시간 달여{' '}<br className="promise-mobile-break" />한식 짜장 소스의 바탕을 만듭니다.</>,
      '오래 달인 육수가 깊고 담백한 짜장 맛을 냅니다.',
    ],
  },
  {
    id: 'aging',
    title: <>8일 밤낮, <span className="promise-title-emphasis">192시간</span> 숙성</>,
    image: '/images/craft-aging.webp',
    imageAlt: '짜장 소스를 통에 담아 넣어 둔 저온 숙성고',
    imageClass: 'aging-card-img',
    desc: [
      <>완성한 한식 짜장 소스를 <span className="promise-desc-emphasis">낮은 온도에서</span> 8일간 숙성합니다.</>,
      '우리가 찾아낸 192시간, 깊은 감칠맛을 위해 기다리는 시간입니다.',
    ],
  },
  {
    id: 'oil',
    title: <>야채를 우려 만든 <span className="promise-title-emphasis">수제기름</span></>,
    image: '/images/craft-oil.webp',
    imageAlt: '수제기름을 만드는 주방의 기름 솥',
    desc: [
      <>야채를 활용해 <span className="promise-desc-emphasis">직접 만든 식물성 기름</span>으로 짜장을 볶습니다.</>,
      <>무거운 기름맛보다 깔끔한 맛을 선택했습니다. <span className="promise-desc-emphasis">짜장에는 고기를 넣지 않습니다.</span></>,
    ],
  },
  {
    id: 'cooking',
    title: <><span className="promise-title-emphasis">주문 즉시</span>, 한 판씩 조리</>,
    image: '/images/craft-cooking.webp',
    imageAlt: '주방에서 불 위의 팬에 짜장을 볶는 모습',
    desc: [
      '한 번에 많이 만들어 덜어내지 않고, 주문을 받은 뒤 한 테이블에 한 판씩 조리합니다.',
      <>손이 더 가더라도 <span className="promise-desc-emphasis">한 분 한 분께 제대로 대접</span>하기 위한 방식입니다.</>,
    ],
  },
  {
    id: 'master',
    title: <><span className="promise-title-emphasis">30년 내공</span>, 한식대가 이경래의 비법</>,
    image: '/images/craft-master.webp',
    imageAlt: '한식의 날 행사에서 함께한 산내돌짜장 대표(왼쪽)와 이종임 한식명장(오른쪽)',
    caption: '한식의 날, 이종임 한식명장과 함께',
    imageClass: 'master-card-img',
    desc: [
      '전통의 발효와 숙성 지혜를 오늘의 짜장에 맞게 새롭게 풀어냈습니다.',
      <>익숙한 짜장면을 <span className="promise-desc-emphasis">한식의 방식으로 다시 만든</span> 경험의 결과입니다.</>,
    ],
  },
];

const renderCard = (item) => (
  <div key={item.id} className="promise-card">
    <div className="card-photo-box">
      <img src={item.image} loading="lazy" alt={item.imageAlt} className={item.imageClass} />
    </div>
    <div className="card-body">
      {item.caption && <p className="card-photo-caption">{item.caption}</p>}
      <h3 className="card-title">{item.title}</h3>
      <div className="card-desc-group">
        <p>{item.desc[0]}</p>
        <p>{item.desc[1]}</p>
      </div>
    </div>
  </div>
);

export default function Philosophy() {
  return (
    <section id="philosophy" className="philosophy-section section-padding">
      <div className="container">
        <div className="section-header text-center animate-fade-in-up">
          <h2 className="philosophy-main-title">산내돌짜장이 <span className="time-highlight">다른 5가지</span></h2>
          <p className="philosophy-lead">
            식탁에 오르는 시간 10분,{' '}<br className="promise-mobile-break" />
            그러나 우리는 <span className="time-highlight">192시간</span>을 기다립니다.
          </p>
        </div>

        <div className="promises-grid animate-fade-in">
          <div className="cards-row top-row">{reasons.slice(0, 3).map(renderCard)}</div>
          <div className="cards-row bottom-row">{reasons.slice(3).map(renderCard)}</div>
        </div>
      </div>

      <style>{`
        .philosophy-section {
          background-color: var(--brand-section-bg);
          padding: 100px 0 110px 0;
          position: relative;
          border-top: 1px solid var(--brand-section-divider);
        }

        .philosophy-main-title {
          font-size: 48px;
          font-weight: 900;
          line-height: 1.25;
          color: var(--brand-card-title);
          letter-spacing: -1.2px;
          margin-bottom: 16px;
          word-break: keep-all;
        }

        .philosophy-lead {
          margin: 0 0 48px;
          color: var(--brand-card-body);
          font-size: 22px;
          font-weight: 500;
          line-height: 1.6;
          word-break: keep-all;
        }

        .time-highlight {
          color: var(--brand-card-accent);
          font-weight: 900;
        }

        /* Promises Grid */
        .promises-grid {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 0;
        }

        .cards-row {
          display: grid;
          gap: 24px;
        }

        .top-row {
          grid-template-columns: repeat(3, 1fr);
        }

        .bottom-row {
          grid-template-columns: repeat(2, 1fr);
          max-width: 780px;
          margin: 0 auto;
          width: 100%;
        }

        .promise-card {
          background-color: var(--brand-card-frame);
          border: 1px solid var(--brand-card-border);
          border-radius: 20px;
          overflow: hidden;
          box-shadow: var(--brand-card-shadow);
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .promise-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--brand-card-shadow-hover);
        }

        .card-photo-box {
          height: 250px;
          background-color: var(--brand-photo-surface);
          overflow: hidden;
          border-radius: 20px 20px 0 0;
        }

        .card-photo-box img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .card-photo-box .master-card-img {
          object-position: 50% 0%;
          filter: saturate(0.88);
          transform: scale(1.1) translateY(-4.5%);
        }

        .card-photo-box .aging-card-img {
          object-position: center top;
          transform: scale(1.2) translateY(-1.4%);
          transform-origin: center top;
        }

        .card-body {
          padding: 22px 20px 24px 20px;
          background-color: var(--brand-card-surface);
          flex: 1;
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .card-photo-caption {
          margin: -10px 0 14px;
          color: var(--brand-card-body);
          font-size: 12.5px;
          line-height: 1.5;
          word-break: keep-all;
        }

        .card-title {
          font-size: 17px;
          font-weight: 800;
          color: var(--brand-card-title);
          margin-bottom: 12px;
          line-height: 1.35;
          letter-spacing: -0.4px;
        }

        .promise-mobile-break { display: none; }

        .card-desc-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .card-desc-group p {
          font-size: 13px;
          color: var(--brand-card-body);
          line-height: 1.55;
          margin: 0;
          letter-spacing: -0.2px;
          word-break: keep-all;
        }

        @media (max-width: 1024px) {
          .philosophy-main-title {
            font-size: 38px;
          }
          .top-row {
            grid-template-columns: repeat(2, 1fr);
          }
          .bottom-row {
            max-width: 100%;
          }
        }

        @media (max-width: 767px) {
          .philosophy-section { padding: 22px 0 24px; }
          .philosophy-main-title {
            margin-bottom: 10px;
            font-size: min(7.8vw, 28px);
            font-weight: 700;
            line-height: 1.4;
            letter-spacing: 0;
          }
          .philosophy-lead {
            margin-bottom: 26px;
            font-size: 17px;
            font-weight: 400;
          }
          .time-highlight { font-weight: 700; }
          .top-row, .bottom-row {
            grid-template-columns: 1fr;
          }
          .card-photo-box {
            height: clamp(190px, 58vw, 260px);
          }
          .card-title {
            color: #382B23;
            font-size: 18px;
            font-weight: 700;
            letter-spacing: 0;
            word-break: keep-all;
            overflow-wrap: normal;
          }
          .card-photo-caption { font-size: 13.5px; }
          .promise-title-emphasis { color: #9B3A2E; }
          .card-desc-group p {
            font-size: 14.5px;
            overflow-wrap: normal;
          }
          .promise-desc-emphasis { font-weight: 700; }
          .promise-mobile-break { display: initial; }
        }
      `}</style>
    </section>
  );
}
