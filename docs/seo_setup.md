# 검색 최적화(SEO·AEO·GEO) 설정

대표 주소: `https://homepage-mu-fawn-13.vercel.app/` (Vercel 배포)

## 첫 화면 HTML 미리 만들기

- `npm run build`는 화면 빌드 → 서버용 빌드(`src/entry-server.jsx`) → `scripts/prerender.mjs` 순서로 실행된다.
- `dist/index.html`: 첫 화면 본문과 가게 정보 구조화 데이터(JSON-LD)가 들어 있다. 자바스크립트를 실행하지 않는 수집 로봇도 읽을 수 있다.
- `dist/app.html`: `/admin`, `/admin/login`, `/admin/reset-password`, `/signup`이 쓰는 빈 틀. 검색 제외(`noindex`)로 둔다.
- 필수 문구나 사진 파일이 빠지면 빌드가 실패한다.
- **화면 주소를 새로 만들면 `src/App.jsx`와 `vercel.json`의 `rewrites`에 함께 추가한다.** 등록하지 않은 주소는 `public/404.html`이 404로 응답한다.
- 첫 화면 컴포넌트를 그리는 동안에는 `window`, `document`를 쓰지 않는다. `useEffect`나 클릭 처리 안에서만 쓴다.

## 가게 정보와 질문·답변

- 전화, 주소, 한 줄 소개, 질문·답변, 구조화 데이터는 `src/data/store.js`에서 고친다.
- 영업시간은 `src/data/store.js`(질문·답변, 구조화 데이터)와 `src/components/Reservation.jsx`(오시는 길) 두 파일을 함께 고친다.
- 제목, 설명, 공유용 사진은 `index.html`의 `home-meta` 구간에 있다.
- 내용을 바꾸면 `public/sitemap.xml`의 `lastmod`도 바꾼다.
- 도메인을 바꾸면 `src/data/store.js`, `index.html`, `public/robots.txt`, `public/sitemap.xml`을 함께 고친다.
- 홈페이지 전화는 매장 일반 전화 `042-282-0457`이다. 네이버 스마트콜 `0507-1340-0457`은 네이버 플레이스에서만 쓴다.

## 표기 규칙

- '대한민국 최초 한식 짜장면'의 '한식'은 화면에서도 한자(韓食)가 아니라 한글로 쓴다.
- 갈비찜에 '매운', '매콤'을 쓰지 않는다('맵칼한'은 사용). '한상', '365', 주차 대수도 쓰지 않는다.
- 숙성이나 조리 방식을 '속이 편하다'의 원인으로 단정하지 않는다.

## 사진

- 화면에서 쓰는 사진은 `public/images/`의 WebP 파일이다(가로 최대 1,800px). 사진 27장이 72.8MB에서 약 4MB로 줄었다.
- '사랑, 정성, 잇다' 이야기는 그림이 아니라 `src/components/Story.jsx`의 글자다. 배경 그림(`story-hearth.webp`)과 제목·맺음말 붓글씨만 이미지이며, 붓글씨는 `alt`에 같은 문구를 적는다.
- 공유용 사진은 `public/images/og-sannaedol.jpg`(1200×630).
- 원본 사진은 이전 위치에 그대로 있다. `public/trust/`의 인증·방송 사진은 바꾸지 않았다.

## 소유확인

- 네이버: `index.html`의 `naver-site-verification`, `public/naverf4c8a6664ce3b861bcbee558d8525e1b.html`
- 구글: `public/googlef323af8c6496346f.html`
