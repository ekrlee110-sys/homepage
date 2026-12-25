import React from 'react';

// 가격은 메뉴판 그림, MenuBoard.jsx와 똑같이 맞춘다.
const teaHerbs = ['상황버섯', '엄나무', '황기', '감초', '대추'];
const prices = [
  { people: '2인', total: '29,000원', each: '14,500원' },
  { people: '3인', total: '39,000원', each: '13,000원' },
  { people: '4인', total: '49,000원', each: '12,250원' },
];

export default function Benefits() {
  return (
    <section id="benefits" className="benefits-section" aria-labelledby="benefits-title">
      <div className="container">
        <h2 id="benefits-title" className="benefits-title">짜장면 시켰을 뿐인데,<br />부침개부터 부칩니다</h2>
        <p className="benefits-joke">기분 좋게 웃어 주시면 <strong>0원</strong>, <br />미소를 아끼시면 그냥 <strong>빵원</strong></p>

        <div className="benefits-grid">
          <article className="benefit benefit-pancake">
            <img src="/images/side-pancake.webp" alt="노릇하게 부친 김치부침개" loading="lazy" />
            <div>
              <p className="pancake-intro"><strong>국내산 배추</strong>로 담근<br />맛깔난 김치로 부치는</p>
              <div className="benefit-head"><h3>김치부침개</h3><span className="benefit-zero">0원</span></div>
              <p><strong>바삭하고 쫀득한</strong> 김치부침개 반죽을 테이블마다 하나씩 드립니다. 돌짜장을 기다리는 동안 직접 부쳐 드세요.</p>
              <p className="benefit-value">하나 더 추가하면 5,000원, <strong>첫 하나는 0원</strong></p>
            </div>
          </article>

          <article className="benefit benefit-tea">
            <div className="benefit-head"><h3>9시간 우린 상황버섯 한방차</h3><span className="benefit-zero">0원</span></div>
            <p className="benefit-lead">어머니께 드리는 마음으로 달입니다</p>
            <p>9시간 우린 상황버섯에 엄나무, 황기, 감초, 대추를 넣고, 내가 마신다는 생각으로 <strong>한 번 더 정성껏</strong> 달였습니다.</p>
            <ul className="tea-herbs" aria-label="차에 들어가는 재료">
              {teaHerbs.map((herb) => <li key={herb}>{herb}</li>)}
            </ul>
          </article>

          <article className="benefit">
            <div className="benefit-head"><h3>추억의 옥수수 강냉이</h3><span className="benefit-zero">0원</span></div>
            <p className="benefit-lead">“뻥이요!” 소리에 귀를 막던 그 시절</p>
            <p>장날이면 한 봉지 안고 오던 고소한 뻥튀기, 그 맛 그대로 셀프로 즐기세요.</p>
          </article>

          <article className="benefit">
            <div className="benefit-head"><h3>최고급 원두커피</h3><span className="benefit-zero">0원</span></div>
            <p className="benefit-lead">커피 전문점은 아니지만, 원두만은 최고급</p>
            <p>식사의 마지막 한 잔까지 좋은 원두로 내립니다. 셀프로 즐기세요.</p>
          </article>
        </div>

        <div className="benefits-price">
          <h3>여기에 돌짜장 값만 내시면 됩니다</h3>
          <p>192시간 숙성 돌짜장</p>
          <ul>
            {prices.map(({ people, total, each }) => (
              <li key={people}>
                <span className="price-people">{people}</span>
                <strong>{total}</strong>
                <span className="price-each">1인당 {each}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        .benefits-section { padding: 80px 0; background: #ffe09a; color: #17130f; word-break: keep-all; }
        .benefits-title { margin: 0; color: #17130f; font-size: 48px; font-weight: 900; line-height: 1.25; letter-spacing: -1.4px; text-align: center; }
        .benefits-joke { margin: 14px 0 32px; font-size: 22px; font-weight: 700; text-align: center; }
        .benefits-joke br { display: none; }
        .benefits-joke strong { color: #c80000; font-weight: 900; }
        .benefits-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .benefit { padding: 24px; border-radius: 18px; background: #ffffff; }
        .benefit-pancake { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1.4fr; align-items: center; gap: 28px; padding: 0; overflow: hidden; }
        .benefit-pancake img { display: block; width: 100%; height: 100%; min-height: 250px; max-height: 300px; object-fit: cover; }
        .benefit-pancake > div { padding: 20px 28px 20px 0; }
        .benefit-tea { grid-column: 1 / -1; }
        .benefit-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
        .benefit h3 { margin: 0; color: #17130f; font-size: 24px; font-weight: 900; line-height: 1.3; letter-spacing: -0.6px; }
        .benefit-zero { flex: none; padding: 4px 14px; border-radius: 8px; background: #c80000; color: #ffffff; font-size: 22px; font-weight: 900; line-height: 1.4; }
        .benefit p { margin: 0; color: #443830; font-size: 17px; line-height: 1.6; }
        .benefit .benefit-lead { margin-bottom: 4px; color: #8c2d19; font-size: 18px; font-weight: 800; line-height: 1.45; }
        .benefit p strong { color: #17130f; font-weight: 800; }
        .benefit .pancake-intro { margin-bottom: 2px; color: #6b3a22; font-family: 'Noto Serif KR', 'Nanum Myeongjo', Batang, serif; font-size: 23px; font-weight: 500; line-height: 1.5; }
        .benefit .pancake-intro strong { color: #a3271a; font-weight: 700; box-shadow: inset 0 -0.42em 0 #ffe09a; }
        .benefit-pancake .benefit-head h3 { font-size: 34px; }
        .benefit .benefit-value { margin-top: 10px; color: #17130f; font-weight: 500; }
        .benefit .benefit-value strong { color: #c80000; font-weight: 800; }
        .tea-herbs { display: flex; flex-wrap: wrap; gap: 8px; margin: 14px 0 0; padding: 0; list-style: none; }
        .tea-herbs li { padding: 7px 15px; border-radius: 8px; background: #f6ead2; color: #5a3313; font-size: 16px; font-weight: 700; }
        .benefits-price { margin-top: 16px; padding: 28px 24px; border-radius: 18px; background: #17130f; text-align: center; }
        .benefits-price h3 { margin: 0; color: #ffffff; font-size: 26px; font-weight: 900; letter-spacing: -0.6px; }
        .benefits-price > p { margin: 6px 0 18px; color: #ffe09a; font-size: 17px; font-weight: 700; }
        .benefits-price ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin: 0; padding: 0; list-style: none; }
        .benefits-price li { display: flex; flex-direction: column; gap: 2px; padding: 16px 6px; border-radius: 12px; background: #ffffff; }
        .price-people { color: #443830; font-size: 17px; font-weight: 700; }
        .benefits-price li strong { color: #c80000; font-size: 28px; font-weight: 900; letter-spacing: -0.8px; }
        .price-each { color: #443830; font-size: 16px; }

        @media (max-width: 767px) {
          .benefits-section { padding: 36px 0; }
          .benefits-title { font-size: clamp(26px, 8.2vw, 34px); }
          .benefits-joke { margin: 10px 0 20px; font-size: 19px; line-height: 1.45; }
          .benefits-joke br { display: initial; }
          .benefits-grid { gap: 10px; }
          .benefit { padding: 18px 16px; border-radius: 14px; }
          .benefit-pancake { display: block; padding: 0; }
          .benefit-pancake img { height: 180px; min-height: 0; }
          .benefit-pancake > div { padding: 16px; }
          .benefit h3 { font-size: 20px; }
          .benefit .pancake-intro { font-size: 20px; }
          .benefit-pancake .benefit-head h3 { font-size: 30px; }
          .benefit-zero { padding: 3px 10px; font-size: 18px; }
          .benefit p { font-size: 16px; }
          .benefits-grid { grid-template-columns: minmax(0, 1fr); }
          .benefit .benefit-lead { font-size: 16.5px; }
          .tea-herbs { gap: 6px; }
          .tea-herbs li { padding: 6px 10px; font-size: 15px; }
          .benefits-price { margin-top: 10px; padding: 22px 12px; border-radius: 14px; }
          .benefits-price h3 { font-size: 20px; }
          .benefits-price ul { grid-template-columns: 1fr; gap: 8px; }
          .benefits-price li { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 12px; padding: 12px 14px; text-align: left; }
          .benefits-price li strong { font-size: 23px; }
          .price-each { font-size: 15px; }
        }
      `}</style>
    </section>
  );
}
