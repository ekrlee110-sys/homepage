// 매장 정보와 손님 질문의 원본. 화면(FAQ·오시는 길)과 구조화 데이터가 함께 사용한다.
export const SITE_URL = 'https://homepage-mu-fawn-13.vercel.app';

export const NAVER_PLACE_URL = 'https://map.naver.com/p/entry/place/1247811128';

export const NAVER_REVIEW_URL = 'https://m.place.naver.com/restaurant/1247811128/review/visitor';

// 한국 시각 기준 영업 안내. 영업시간이 바뀌면 아래 FAQ·hours와 함께 고친다.
export function visitStatus(now = new Date()) {
  const korea = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const day = korea.getUTCDay();
  const minute = korea.getUTCHours() * 60 + korea.getUTCMinutes();
  const opens = day === 0 || day === 6 ? 660 : 690;
  const openText = opens === 660 ? '오늘 오전 11시에 문을 엽니다' : '오늘 오전 11시 30분에 엽니다 (공휴일은 11시)';
  if (day === 1) return '월요일은 쉽니다 (공휴일이면 11시에 엽니다)';
  if (minute < opens) return openText;
  if (minute < 930) return '지금 영업시간 · 준비시간 오후 3:30~4:30';
  if (minute < 990) return '지금은 준비시간 · 오후 4시 30분에 엽니다';
  if (minute <= 1160) return '지금 영업시간 · 마지막 주문 저녁 7:20';
  return day === 0 ? '오늘은 마감 · 월요일은 쉽니다' : '오늘은 마감 · 내일 뵙겠습니다';
}

// 첫 화면 알림. until(한국 시각)이 지나면 화면에서 저절로 사라진다. 알릴 것이 없으면 null로 둔다.
export const heroNotice = {
  image: '/images/new-year-bow.webp',
  imageAlt: '새해 복 많이 받으세요. 한옥 처마 아래 돌짜장을 사이에 두고 두 사람이 앞을 보고 두 손 모아 인사하는 그림',
  title: '1월 1일(금) 새해 첫날 정상영업합니다.',
  detail: '11:00~20:00, 마지막 주문 19:20',
  until: '2027-01-02T00:00:00+09:00',
};

export const CATCHTABLE_URL = 'https://app.catchtable.co.kr/ct/shop/sndjj_daejeon';

// 바깥 채널 주소. 비워 두면 화면에 나오지 않는다.
export const channelUrls = {
  naverPlace: 'https://m.place.naver.com/restaurant/1247811128/home',
  blog: 'https://blog.naver.com/sannaedol_zzajang',
  instagram: 'https://www.instagram.com/sannaedol_zzajang/',
  youtube: 'https://www.youtube.com/channel/UCX7FizK5GMdoHCX_MTBKOnA/shorts',
  tiktok: 'https://www.tiktok.com/@sannae_dolljjajang',
};

export const store = {
  name: '산내돌짜장 대전본점',
  phone: '042-282-0457',
  address: '대전광역시 동구 산내로 457',
  intro: '산내돌짜장은 대전 동구 산내로에 있는 한식 짜장면 전문점으로, 돌판에 낸 짜장면을 묵은지 찜에 싸 먹습니다.',
};

export const faqs = [
  {
    q: '산내돌짜장은 어디에 있나요?',
    a: '산내돌짜장은 대전광역시 동구 산내로 457(하소동)에 있는 한식 짜장면 전문점입니다. 대전역에서 차로 20분대, 만인산 자연휴양림과 상소동 산림욕장에서 각각 차로 약 5분 거리입니다.',
  },
  {
    q: '영업시간과 휴무일은 언제인가요?',
    a: '산내돌짜장은 화~금 11시 30분, 토·일과 공휴일 11시에 열고 20시에 닫습니다. 브레이크타임은 주말을 포함해 15시 30분~16시 30분이고, 라스트오더는 19시 20분입니다. 매주 월요일에 쉬며, 월요일이 공휴일이면 11시에 열어 정상영업합니다.',
  },
  {
    q: '가격은 얼마인가요?',
    a: '192숙성 돌짜장은 2인 29,000원, 3인 39,000원, 4인 49,000원입니다. 다른 돌짜장은 2인 기준 33,000원부터 39,000원까지이고, 1인 추가 시 10,000원이 더해집니다. 둥지갈비찜(소)이 함께 나오는 2인 세트는 49,000원부터 있습니다.',
  },
  {
    q: '3명, 4명이 가면 돌판이 몇 개 나오나요?',
    a: '산내돌짜장은 3인, 4인 세트도 돌짜장이 돌판 하나에 나오고, 인원에 맞춰 양이 늘어납니다. 한 테이블에 한 판씩 조리해 뜨거운 돌판 그대로 내어 드립니다. 갈비찜이 함께 나오는 세트는 모두 2인, 3인, 4인이 있습니다.',
  },
  {
    q: '세트의 갈비찜을 더 큰 것으로 바꿀 수 있나요?',
    a: '네, 소·중·대 중에서 고르실 수 있습니다. 세트 가격은 갈비찜(소) 기준이고, 중으로 바꾸시면 9,000원, 대로 바꾸시면 22,000원이 더해집니다. 예를 들어 192숙성 돌짜장 2인 세트는 소 49,000원, 중 58,000원, 대 71,000원입니다.',
  },
  {
    q: '묵은지 쌈 돌짜장 세트는 어떻게 먹나요?',
    a: '덜어 놓은 짜장면을 맵달한 갈비 양념과 먼저 잘 섞은 뒤, 묵은지에 갈빗살, 파채와 함께 올려 돌돌 말아 드시면 됩니다. 묵은지는 국내산 배추로 담근 맛깔난 김치를 6개월 이상 저온에서 숙성하고, 푹 쪄낸 뒤 12시간 더 숙성해 부드럽고 개운합니다.',
  },
  {
    q: '짜장에 고기가 들어가나요?',
    a: '산내돌짜장의 짜장에는 고기가 들어가지 않습니다. 해물과 야채를 식물성 기름에 볶습니다. 갈비찜에는 한돈 인증 돼지갈비를 씁니다.',
  },
  {
    q: '192시간 숙성은 무엇을 숙성한다는 뜻인가요?',
    a: '완성한 짜장 소스를 낮은 온도에서 192시간, 곧 8일 동안 숙성한다는 뜻입니다. 소스에는 상황버섯을 9시간 달인 육수를 씁니다.',
  },
  {
    q: '무료로 주는 것은 무엇인가요?',
    a: '국내산 배추로 담근 맛깔난 김치를 듬뿍 넣은 김치부침개 반죽을 테이블마다 하나씩 드립니다. 상황버섯차, 옥수수 강냉이, 원두커피도 셀프 코너에서 무료로 드실 수 있습니다.',
  },
  {
    q: '주차할 수 있나요?',
    a: '네, 산내돌짜장은 주차가 무료입니다. 매장 전용 주차장과 식당 옆 골목길에 세우시면 됩니다.',
  },
  {
    q: '예약할 수 있나요?',
    a: `단체는 전화(${store.phone})로 예약 문의를 받습니다. 예약 시간은 평일 11시 30분, 주말 11시, 그리고 평일과 주말 모두 오후 4시 30분입니다. 단체가 아니면 시간 지정 예약 없이 캐치테이블 웨이팅을 이용해 주세요.`,
  },
  {
    q: '아이와 함께 가도 되나요?',
    a: '네, 산내돌짜장에는 유아의자가 있습니다. 인원이 많으면 전화로 문의해 주세요.',
  },
  {
    q: '식사 전후에 들를 만한 곳이 있나요?',
    a: '만인산 자연휴양림, 상소동 산림욕장, 상소오토캠핑장이 산내돌짜장에서 각각 차로 약 5분 거리입니다. 금산 추부면의 하늘물빛정원은 차로 약 15분 걸립니다.',
  },
  {
    q: '산내돌짜장면과 산내돌짜장은 같은 곳인가요?',
    a: "네, 대전 동구 산내로 457에 있는 같은 가게입니다. 관광 안내 사이트에는 '산내돌짜장면 대전본점'으로 나오기도 합니다.",
  },
];

const weekdays = ['Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const weekend = ['Saturday', 'Sunday', 'PublicHolidays'];
const hours = (dayOfWeek, opens, closes) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek, opens, closes });

export const restaurantJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': `${SITE_URL}/#restaurant`,
  name: store.name,
  alternateName: ['산내돌짜장', '산내돌짜장면 대전본점'],
  description: store.intro,
  url: `${SITE_URL}/`,
  image: [`${SITE_URL}/images/og-sannaedol.jpg`],
  telephone: `+82-${store.phone.replace(/^0/, '')}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '산내로 457',
    addressLocality: '동구',
    addressRegion: '대전광역시',
    addressCountry: 'KR',
  },
  servesCuisine: ['한식', '짜장면'],
  menu: `${SITE_URL}/#menu`,
  openingHoursSpecification: [
    hours(weekdays, '11:30', '15:30'),
    hours(weekend, '11:00', '15:30'),
    hours([...weekdays, ...weekend], '16:30', '20:00'),
  ],
  sameAs: [
    NAVER_PLACE_URL,
    'https://blog.naver.com/sannaedol_zzajang',
    'https://www.instagram.com/sannaedol_zzajang/',
    'https://www.youtube.com/channel/UCX7FizK5GMdoHCX_MTBKOnA',
    channelUrls.tiktok,
    CATCHTABLE_URL,
  ],
};
