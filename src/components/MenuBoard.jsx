import React from 'react';

// 가격은 메뉴판 그림(public/images/menu-board*.webp)과 똑같이 맞춘다. 그림을 바꾸면 여기도 함께 고친다.
const priceGroups = [
  {
    title: '돌짜장',
    note: '네 가지 모두 1인 추가 시 +10,000원',
    items: [
      ['192숙성 돌짜장 2인', '29,000원'],
      ['192숙성 돌짜장 3인', '39,000원'],
      ['192숙성 돌짜장 4인', '49,000원'],
      ['추부깻잎 돌짜장 2인', '33,000원'],
      ['청양고추 돌짜장 2인', '35,000원'],
      ['묵은지 쌈 돌짜장 2인', '39,000원'],
    ],
  },
  {
    title: '한돈 둥지갈비찜(小) 2인 세트',
    note: '1인 추가 시 +10,000원',
    items: [
      ['192숙성 돌짜장 세트', '49,000원'],
      ['추부깻잎 돌짜장 세트', '53,000원'],
      ['청양고추 돌짜장 세트', '55,000원'],
      ['묵은지 쌈 돌짜장 세트', '59,000원'],
    ],
  },
  {
    title: '둥지갈비찜과 곁들이기',
    note: '김치부침개 반죽은 테이블당 1개 드리고, 상황버섯차와 강냉이, 원두커피는 무료 셀프입니다',
    items: [
      ['둥지갈비찜 중', '42,000원'],
      ['둥지갈비찜 대', '55,000원'],
      ['칠리 비빔만두', '6,800원'],
      ['날치알 비빔밥', '3,000원'],
      ['김치부침개 반죽 1개 추가', '5,000원'],
    ],
  },
];

export default function MenuBoard() {
  return (
    <div id="menu-board" className="menu-board-block">
      <h2 className="menu-headline">메뉴판</h2>

      {/* 휴대폰에서는 글씨가 읽히도록 왼쪽과 오른쪽을 위아래로 나누어 보여 준다. */}
      <a className="menu-board-link" href="/images/menu-board.webp" target="_blank" rel="noopener">
        <span className="menu-board-sheet">
          <img
            src="/images/menu-board-left.webp"
            alt="산내돌짜장 메뉴판 왼쪽: 김치부침개 반죽과 셀프 메뉴, 192숙성 돌짜장 가격"
            width="1200"
            height="1714"
            loading="lazy"
          />
          <img
            src="/images/menu-board-right.webp"
            alt="산내돌짜장 메뉴판 오른쪽: 둥지갈비찜 2인 세트, 돌짜장 세 가지, 곁들이기 가격과 영업 안내"
            width="1200"
            height="1680"
            loading="lazy"
          />
        </span>
        <span className="menu-board-zoom">메뉴판 크게 보기</span>
      </a>

      <details className="menu-board-prices">
        <summary>가격을 글자로 보기</summary>
        <div className="menu-board-groups">
          {priceGroups.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <dl>
                {group.items.map(([name, price]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{price}</dd>
                  </div>
                ))}
              </dl>
              <p>{group.note}</p>
            </div>
          ))}
        </div>
      </details>

      <style>{`
        .menu-board-block { margin-top: 85px; padding-top: 20px; border-top: 1px dashed var(--brand-section-divider); }
        .menu-board-link { display: block; margin-top: 28px; text-decoration: none; }
        .menu-board-sheet { display: grid; grid-template-columns: 1668fr 1701fr; overflow: hidden; border-radius: 16px; box-shadow: var(--brand-card-shadow); }
        .menu-board-sheet img { display: block; width: 100%; height: 100%; }
        .menu-board-zoom { display: block; width: fit-content; margin: 18px auto 0; padding: 13px 26px; border: 1px solid var(--brand-card-title); border-radius: 999px; color: var(--brand-card-title); font-size: 16px; font-weight: 700; }
        .menu-board-prices { margin-top: 22px; border: 1px solid var(--brand-card-border); border-radius: 16px; background: var(--brand-card-surface); color: var(--brand-card-title); }
        .menu-board-prices summary { padding: 17px 22px; font-size: 16px; font-weight: 700; cursor: pointer; }
        .menu-board-groups { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; padding: 6px 22px 24px; }
        .menu-board-groups h3 { margin: 0 0 8px; font-size: 17px; font-weight: 800; word-break: keep-all; }
        .menu-board-groups dl { margin: 0; }
        .menu-board-groups dl div { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--brand-card-border); font-size: 15px; }
        .menu-board-groups dd { margin: 0; font-weight: 700; white-space: nowrap; }
        .menu-board-groups p { margin: 10px 0 0; color: var(--brand-card-body); font-size: 14px; line-height: 1.6; word-break: keep-all; }

        @media (max-width: 767px) {
          .menu-board-block { margin-top: 40px; padding-top: 22px; }
          .menu-board-link { margin-top: 18px; }
          .menu-board-sheet { grid-template-columns: 1fr; border-radius: 12px; }
          .menu-board-sheet img { height: auto; }
          .menu-board-groups { grid-template-columns: 1fr; gap: 26px; }
        }
      `}</style>
    </div>
  );
}
