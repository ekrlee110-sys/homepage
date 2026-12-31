import React from 'react';
import VisitCta from './VisitCta';

// 가격은 메뉴판 그림, MenuBoard.jsx와 똑같이 맞춘다.
const teaHerbs = ['엄나무', '황기', '감초', '대추'];
const prices = [
  { people: '2인', total: '29,000원', each: '14,500원' },
  { people: '3인', total: '39,000원', each: '13,000원' },
  { people: '4인', total: '49,000원', each: '12,250원' },
];

// 국내산 배추를 한눈에 알아보게 하는 그림
function Cabbage() {
  return (
    <svg className="cabbage" viewBox="0 0 120 150" aria-hidden="true">
      <path d="M60 146C28 146 8 118 10 80 11 48 22 20 40 12c8 6 12 2 20-4 8 6 12 10 20 4 18 8 29 36 30 68 2 38-18 66-50 66Z" fill="#6fa844" />
      <path d="M60 146C36 146 22 118 23 84c1-30 9-52 24-60 5 5 8 2 13-3 5 5 8 8 13 3 15 8 23 30 24 60 1 34-13 62-37 62Z" fill="#a9cf6b" />
      <path d="M60 146c-17 0-26-26-25-56 1-26 6-42 16-49 4 4 6 2 9-2 3 4 5 6 9 2 10 7 15 23 16 49 1 30-8 56-25 56Z" fill="#dcebaa" />
      <path d="M60 146c-9 0-14-22-13-46 0-18 4-34 13-42 9 8 13 24 13 42 1 24-4 46-13 46Z" fill="#fbfbef" />
      <g fill="none" strokeLinecap="round" strokeWidth="2.5">
        <path d="M60 138V72M60 112l-7-12M60 112l7-12M60 92l-5-9M60 92l5-9" stroke="#d3dfb0" />
        <path d="M41 128c-7-22-6-46 2-68M79 128c7-22 6-46-2-68" stroke="#f4f8dd" />
        <path d="M27 118c-6-22-5-46 4-68M93 118c6-22 5-46-4-68" stroke="#d2e6a3" />
      </g>
    </svg>
  );
}

export default function Benefits() {
  return (
    <section id="benefits" className="benefits-section" aria-labelledby="benefits-title">
      <div className="container">
        <h2 id="benefits-title" className="benefits-title">짜장면 시켰을 뿐인데,<br />부침개부터 부칩니다</h2>
        <p className="benefits-joke">기분 좋게 웃어 주시면 <strong>0원</strong>, <br />미소를 아끼시면 그냥 <strong>빵원</strong></p>

        <div className="benefits-grid">
          <article className="benefit benefit-pancake">
            <div className="cabbage-banner">
              <Cabbage />
              <p><strong>국내산 배추로</strong> 담근 맛깔난 김치</p>
            </div>
            <div className="pancake-body">
              <img src="/images/benefit-pancake.webp" alt="국내산 배추로 담근 맛깔난 김치를 듬뿍 넣어 노릇하고 바삭하게 부친 김치부침개" width="1200" height="675" loading="lazy" />
              <div>
                <p className="benefit-intro">고소하게 부쳐 먹는</p>
                <div className="benefit-head"><h3>김치부침개</h3><span className="benefit-zero">0원</span></div>
                <p>맛깔난 김치를 듬뿍 넣은 <strong>바삭하고 쫀득한</strong> 부침개 반죽을 테이블마다 하나씩 드립니다.</p>
                <p className="benefit-value"><strong>처음은 0원</strong>맛있어서 하나 더 추가하면 5,000원</p>
              </div>
            </div>
          </article>

          <article className="benefit benefit-tea">
            <img src="/images/benefit-mushroom-bright.webp" alt="차를 달이는 데 쓰는 말린 상황버섯" width="1200" height="672" loading="lazy" />
            <div>
              <p className="benefit-intro">진시황도 탐냈을</p>
              <div className="benefit-head"><h3>9시간 우린 상황버섯차</h3><span className="benefit-zero">0원</span></div>
              <ul className="tea-herbs" aria-label="차에 더 넣는 재료">
                {teaHerbs.map((herb) => <li key={herb}>{herb}</li>)}
              </ul>
              <p>네 가지를 더 넣고, 어머니께 드리는 마음으로 <strong>한 번 더 정성껏</strong> 달였습니다.</p>
            </div>
          </article>

          <article className="benefit benefit-side benefit-popcorn">
            <img src="/images/benefit-popcorn-1952-bright.webp" alt="1952년 부산, 뻥튀기 터지는 소리에 귀를 막은 아이들과 뻥튀기 장수" width="1000" height="960" loading="lazy" />
            <div>
              <p className="benefit-intro">어린 시절 즐겨 먹던</p>
              <div className="benefit-head"><h3>추억의 옥수수 강냉이</h3><span className="benefit-zero">0원</span></div>
              <p>“뻥이요!” 소리에 귀를 막던 그 시절의 고소한 맛. 식사 후 바깥에서 한 줌 즐기세요.</p>
              <p className="benefit-credit">사진은 1952년 부산의 뻥튀기 장수입니다. 부경근대사료연구소 김한근 · 한국저작권위원회 · 공유마당 CC BY (일부 자름, 밝기 조정)</p>
            </div>
          </article>

          <article className="benefit benefit-side">
            <img src="/images/benefit-coffee-beans-bright.webp" alt="가까이에서 본 커피 원두" width="1000" height="960" loading="lazy" />
            <div>
              <p className="benefit-intro">식사 후에 한 잔</p>
              <div className="benefit-head"><h3>갓 내린 원두커피</h3><span className="benefit-zero">0원</span></div>
              <p>커피 전문점은 아니지만, <strong>원두만은 이름난 카페 부럽지 않습니다.</strong></p>
              <p className="benefit-credit">사진 Theo Crazzolara · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a> (일부 자름, 밝기 조정)</p>
            </div>
          </article>
        </div>

        <div className="benefits-price">
          <h3>여기에 돌짜장 값만 내시면 됩니다</h3>
          <p>192숙성 돌짜장</p>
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
        <VisitCta title={'만인산 자연휴양림·\u200b상소동\u00a0산림욕장에서 차로\u00a05분'} />
      </div>

      <style>{`
        .benefits-section { padding: 80px 0; background: #ffe09a; color: #17130f; word-break: keep-all; }
        .benefits-title { margin: 0; color: #17130f; font-size: 48px; font-weight: 900; line-height: 1.25; letter-spacing: -1.4px; text-align: center; }
        .benefits-joke { margin: 14px 0 32px; font-size: 22px; font-weight: 700; text-align: center; }
        .benefits-joke br { display: none; }
        .benefits-joke strong { color: #c80000; font-weight: 900; }
        .benefits-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .benefit { overflow: hidden; border-radius: 18px; background: #ffffff; }
        .benefit img { display: block; width: 100%; object-fit: cover; }
        .benefit-pancake, .benefit-tea { grid-column: 1 / -1; }
        .cabbage-banner { display: flex; align-items: center; justify-content: center; gap: 22px; padding: 18px 28px; background: #2f6b2f; }
        .cabbage { flex: none; width: 92px; height: auto; }
        .benefit .cabbage-banner p { color: #ffffff; font-size: 26px; font-weight: 700; line-height: 1.35; }
        .benefit .cabbage-banner strong { color: #ffe680; font-size: 46px; font-weight: 900; letter-spacing: -1.4px; }
        .pancake-body { display: grid; grid-template-columns: 1fr 1.5fr; align-items: center; gap: 26px; padding: 24px; }
        .pancake-body img { height: auto; aspect-ratio: 16 / 9; border-radius: 14px; }
        .benefit-tea { display: grid; grid-template-columns: 1fr 1.5fr; align-items: center; }
        .benefit-tea > img { height: 100%; min-height: 230px; }
        .benefit-tea > div { padding: 24px; }
        .benefit-side { display: grid; grid-template-columns: 1fr 1.2fr; align-items: center; }
        .benefit-side > img { height: 100%; min-height: 190px; }
        .benefit-side > img { object-position: center 20%; }
        .benefit .benefit-credit { margin-top: 8px; color: #6b5d52; font-size: 12.5px; line-height: 1.45; }
        .benefit-credit a { color: inherit; }
        .benefit-side > div { padding: 20px; }
        .benefit .benefit-intro { margin-bottom: 2px; color: #a3271a; font-family: 'Noto Serif KR', 'Nanum Myeongjo', Batang, serif; font-size: 20px; font-weight: 700; line-height: 1.45; }
        .benefit-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
        .benefit h3 { margin: 0; color: #17130f; font-size: 26px; font-weight: 900; line-height: 1.3; letter-spacing: -0.8px; }
        .benefit-side h3 { font-size: 22px; }
        .benefit-zero { flex: none; padding: 4px 13px; border-radius: 8px; background: #c80000; color: #ffffff; font-size: 21px; font-weight: 900; line-height: 1.4; }
        .benefit p { margin: 0; color: #443830; font-size: 17px; line-height: 1.6; }
        .benefit p strong { color: #17130f; font-weight: 800; }
        .benefit .benefit-value { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; margin-top: 12px; color: #17130f; font-weight: 500; }
        .benefit .benefit-value strong { color: #c80000; font-size: 22px; font-weight: 900; }
        .tea-herbs { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 12px; padding: 0; list-style: none; }
        .tea-herbs li { padding: 6px 15px; border-radius: 8px; background: #f6ead2; color: #5a3313; font-size: 16px; font-weight: 700; }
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
          .benefits-grid { grid-template-columns: minmax(0, 1fr); gap: 12px; }
          .benefit { border-radius: 14px; }
          .cabbage-banner { gap: 14px; padding: 14px 12px; }
          .cabbage { width: 70px; }
          .benefit .cabbage-banner p { font-size: 18px; }
          .benefit .cabbage-banner strong { display: block; font-size: clamp(30px, 9.6vw, 40px); line-height: 1.2; }
          .pancake-body { display: block; padding: 0; }
          .pancake-body img { height: 165px; aspect-ratio: auto; border-radius: 0; object-position: center 50%; }
          .pancake-body > div { padding: 14px 16px 18px; }
          .benefit-tea { display: block; }
          .benefit-tea > img { height: 165px; min-height: 0; }
          .benefit-tea > div { padding: 14px 16px 18px; }
          .benefit-side { display: block; }
          .benefit-side > img { height: 165px; min-height: 0; }
          .benefit-popcorn > img { height: auto; aspect-ratio: 3 / 2; object-position: center 12%; }
          .benefit-side > div { padding: 14px 16px 18px; }
          .benefit .benefit-intro { font-size: 17.5px; }
          .benefit h3 { font-size: 22px; }
          .benefit-side h3 { font-size: 22px; }
          .benefit-zero { padding: 3px 9px; font-size: 17px; }
          .benefit p { font-size: 16px; }
          .benefit-side p:not(.benefit-intro, .benefit-credit) { font-size: 15.5px; }
          .tea-herbs { gap: 6px; }
          .tea-herbs li { padding: 5px 12px; font-size: 15px; }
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
