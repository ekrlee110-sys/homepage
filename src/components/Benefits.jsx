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
        <p className="benefits-joke">기분 좋게 웃어 주시면 <strong>0원</strong>, <br />인상 쓰시면 <strong>빵원</strong></p>

        <div className="benefits-grid">
          <article className="benefit benefit-pancake">
            <img src="/images/side-pancake.webp" alt="노릇하게 부친 김치부침개" loading="lazy" />
            <div>
              <div className="benefit-head"><h3>김치부침개 반죽</h3><span className="benefit-zero">0원</span></div>
              <p>테이블마다 하나씩 드립니다. 돌짜장을 기다리는 동안 직접 부쳐 드세요.</p>
              <p className="benefit-value">하나 더 추가하면 5,000원, <strong>첫 하나는 0원</strong></p>
            </div>
          </article>

          <article className="benefit benefit-tea">
            <div className="benefit-head"><h3>상황버섯 약재차</h3><span className="benefit-zero">0원</span></div>
            <p>상황버섯 달인 물에 네 가지 약재를 더 넣고 우렸습니다. 따끈하게 한 잔 드세요.</p>
            <ul className="tea-herbs" aria-label="차에 들어가는 재료">
              {teaHerbs.map((herb) => <li key={herb}>{herb}</li>)}
            </ul>
          </article>

          <article className="benefit">
            <div className="benefit-head"><h3>강냉이</h3><span className="benefit-zero">0원</span></div>
            <p>고소한 옥수수 뻥튀기, 셀프로 드세요.</p>
          </article>

          <article className="benefit">
            <div className="benefit-head"><h3>원두커피</h3><span className="benefit-zero">0원</span></div>
            <p>식사 뒤 커피 한 잔, 셀프로 드세요.</p>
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
        .benefit-pancake img { display: block; width: 100%; height: 250px; object-fit: cover; }
        .benefit-pancake > div { padding: 20px 28px 20px 0; }
        .benefit-tea { grid-column: 1 / -1; }
        .benefit-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
        .benefit h3 { margin: 0; color: #17130f; font-size: 24px; font-weight: 900; line-height: 1.3; letter-spacing: -0.6px; }
        .benefit-zero { flex: none; padding: 4px 14px; border-radius: 8px; background: #c80000; color: #ffffff; font-size: 22px; font-weight: 900; line-height: 1.4; }
        .benefit p { margin: 0; color: #443830; font-size: 17px; line-height: 1.6; }
        .benefit .benefit-value { margin-top: 10px; color: #17130f; font-weight: 500; }
        .benefit-value strong { color: #c80000; font-weight: 800; }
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
          .benefit-pancake img { height: 180px; }
          .benefit-pancake > div { padding: 16px; }
          .benefit h3 { font-size: 20px; }
          .benefit-zero { padding: 3px 10px; font-size: 18px; }
          .benefit p { font-size: 16px; }
          .benefit:not(.benefit-pancake):not(.benefit-tea) { padding: 16px 12px; }
          .benefit:not(.benefit-pancake):not(.benefit-tea) h3 { font-size: 18px; }
          .benefit:not(.benefit-pancake):not(.benefit-tea) .benefit-head { gap: 4px; }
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
