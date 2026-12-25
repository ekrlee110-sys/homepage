import React from 'react';
import MenuBoard from './MenuBoard';

export default function Menu() {
  const signatureItems = [
    {
      id: 'aged-zzajang',
      name: '192시간 숙성 돌짜장',
      photoTitle: '메뉴 사진 공간',
      photoGuide: '192시간 숙성 돌짜장',
      description: '담백하고 깊은 짜장 맛을 그대로 즐기는 기본 돌짜장',
      image: '/images/menu-aged.webp',
      imageScale: 1.08,
      imagePosition: 'center 52%',
      badge: '대표 메뉴'
    },
    {
      id: 'chubu-perilla',
      name: '추부깻잎 돌짜장',
      subTitle: '매장에서 10분 거리, 추부에서 자란 깻잎',
      photoTitle: '메뉴 사진 공간',
      photoGuide: '추부깻잎 돌짜장',
      description: '향긋한 추부깻잎과 통들깨를 올려 고소하고 깔끔하게 즐기는 돌짜장',
      image: '/images/menu-chubu.webp',
      imageScale: 1.03,
      imagePosition: 'center 51%',
      badge: '한식 대표'
    },
    {
      id: 'cheongyang-zzajang',
      name: '청양고추 돌짜장',
      photoTitle: '메뉴 사진 공간',
      photoGuide: '청양고추 돌짜장',
      description: '청양고추를 올려 칼칼하게 즐기는 돌짜장',
      image: '/images/menu-cheongyang-board.webp',
      imageScale: 1.00,
      imagePosition: 'center',
      badge: '대표 메뉴'
    },
    {
      id: 'mugeunji-zzajang',
      name: '묵은지 쌈 돌짜장',
      subTitle: '대한민국 최초 묵은지 찜에 싸 먹는 한식 짜장면. 그 개운함을 즐기고 싶다면.',
      photoTitle: '메뉴 사진 공간',
      photoGuide: '묵은지 쌈 돌짜장',
      description: '국내산 배추로 담가 6개월 이상 저온 숙성한 묵은지를 푹 쪄낸 뒤, 12시간 더 숙성해 내드립니다.',
      image: '/images/menu-mugeunji-hot.webp',
      imageScale: 1,
      imagePosition: 'center',
      badge: '시그니처'
    },
    {
      id: 'maninsan-galbi',
      name: '만인산 둥지 갈비찜',
      subTitle: '돌짜장과 함께 곁들이는 대표 메뉴.',
      photoTitle: '메뉴 사진 공간',
      photoGuide: '만인산 둥지 갈비찜',
      description: '한돈 인증 돼지갈비와 파채를 함께 먹는 부드럽고 맵칼한 갈비찜',
      image: '/images/menu-galbi.webp',
      imageScale: 1.05,
      imagePosition: 'center center',
      imageTranslateY: -5,
      badge: '대표 곁들임'
    }
  ];

  const sideDescriptionEmphasis = {
    'side-rice': '뜨거운 돌판에 슥슥 비벼',
    'side-cabbage': '칠리 비빔만두를 싸서'
  };

  const renderSideDescription = (side) => {
    if (side.id === 'side-rice') {
      const [firstLine, secondLine] = side.description.split('\n');
      return <>{side.subTitle}<br />{firstLine}<br />{secondLine}</>;
    }

    if (side.id === 'side-cabbage') {
      return side.description.split('\n').map((line, index) => (
        <React.Fragment key={index}>{index > 0 && <br />}{line}</React.Fragment>
      ));
    }

    const phrase = sideDescriptionEmphasis[side.id];
    const phraseIndex = side.description.indexOf(phrase);
    if (phraseIndex < 0) return side.description;

    return (
      <>
        {side.description.slice(0, phraseIndex)}
        <span className="side-desc-emphasis">{phrase}</span>
        {side.description.slice(phraseIndex + phrase.length)}
      </>
    );
  };

  // 네 세트는 갈비찜이 같고 돌짜장만 다르다. 사진은 돌짜장만 나온 단품 사진을 쓴다.
  const setChoices = [
    // 단품의 어두운 사진은 네 장 가운데 혼자 튀어서, 여기서는 배경이 밝은 사진을 쓴다.
    { id: 'mugeunji-zzajang', description: '개운한 묵은지에 싸 먹는 맛', image: '/images/menu-mugeunji.webp', imageScale: 1.02, imagePosition: 'center 51%' },
    { id: 'chubu-perilla', description: '향긋한 깻잎과 고소한 통들깨' },
    { id: 'aged-zzajang', description: '담백하고 깊은 짜장 맛' },
    { id: 'cheongyang-zzajang', description: '칼칼하게 즐기는 맛' },
  ].map((choice) => ({ ...signatureItems.find((item) => item.id === choice.id), ...choice }));

  const sideMenuItems = [
    {
      id: 'side-rice',
      name: '날치알 돌판 비빔밥',
      subTitle: '톡톡 씹히는 날치알, 고소한 김가루, 남은 짜장 양념.',
      photoTitle: '사이드 사진 공간',
      photoGuide: '날치알 돌판 비빔밥',
      description: '돌판에 비벼 먹는 완벽한 마무리.',
    image: '/images/side-rice.webp'
    },
    {
      id: 'side-cabbage',
      name: '아삭 양배추 칠리 비빔만두',
      photoTitle: '사이드 사진 공간',
      photoGuide: '아삭 양배추 칠리',
      description: '새콤달콤한 양배추 샐러드에\n바삭한 튀김만두를 감싸 먹는 메뉴.\n입안이 산뜻하고 개운해지는 칠리 비빔만두.',
    image: '/images/side-cabbage.webp'
    },
    {
      id: 'side-pancake',
      name: '김치부침개',
      subTitle: '직접 부쳐 먹는 재미. SELF 김치부침개.',
      photoTitle: '사이드 사진 공간',
      photoGuide: '김치부침개',
      description: '돌짜장이 나오는 동안 따끈하게 즐겨보세요.',
      image: '/images/side-pancake.webp'
    }
  ];

  const signatureDescriptionEmphasis = {
    'aged-zzajang': '담백하고 깊은 짜장 맛',
    'chubu-perilla': '고소하고 깔끔하게',
    'cheongyang-zzajang': '칼칼하게 즐기는 돌짜장',
    'mugeunji-zzajang': '6개월 이상 저온 숙성한 묵은지',
    'maninsan-galbi': '부드럽고 맵칼한 갈비찜'
  };

  const renderSignatureDescription = (item) => {
    const phrase = signatureDescriptionEmphasis[item.id];
    const phraseIndex = item.description.indexOf(phrase);
    const desktopDescription = ['mugeunji-zzajang', 'maninsan-galbi'].includes(item.id) && phraseIndex >= 0
      ? <>
          {item.description.slice(0, phraseIndex)}
          <span className="signature-desc-emphasis">{phrase}</span>
          {item.description.slice(phraseIndex + phrase.length)}
        </>
      : item.description;
    const mobileDescription = phraseIndex < 0
      ? item.description
      : <>
          {item.description.slice(0, phraseIndex)}
          <span className="signature-desc-emphasis">{phrase}</span>
          {item.description.slice(phraseIndex + phrase.length)}
        </>;

    return (
      <>
        <span className="signature-description-desktop">{desktopDescription}</span>
        <span className="signature-description-mobile">{mobileDescription}</span>
      </>
    );
  };

  // 대표 메뉴(묵은지 쌈)를 크게 두고, 나머지는 이 순서대로 작게 놓는다.
  const signatureOrder = ['mugeunji-zzajang', 'maninsan-galbi', 'aged-zzajang', 'chubu-perilla', 'cheongyang-zzajang'];
  const signatureCards = signatureOrder.map((id) => signatureItems.find((item) => item.id === id));

  const renderSignatureCard = (item) => (
    <div key={item.id} className={`signature-card ${item.id === 'chubu-perilla' ? 'signature-card-chubu' : ''} ${item.id === 'mugeunji-zzajang' ? 'signature-card-mugeunji' : ''} ${item.id === 'maninsan-galbi' ? 'signature-card-galbi' : ''}`}>
      <div className="sig-photo-box">
        <img
          src={item.image}
          loading="lazy"
          alt={item.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: item.imagePosition,
            transform: `translateY(${item.imageTranslateY || 0}px) scale(${item.imageScale || 1})`,
            transformOrigin: 'center center'
          }}
          className={`sig-card-img ${item.id === 'aged-zzajang' || item.id === 'chubu-perilla' || item.id === 'cheongyang-zzajang' || item.id === 'maninsan-galbi' ? 'sig-card-img-featured' : ''} ${item.id === 'chubu-perilla' ? 'sig-card-img-chubu' : ''} ${item.id === 'mugeunji-zzajang' ? 'sig-card-img-mugeunji' : ''} ${item.id === 'maninsan-galbi' ? 'sig-card-img-galbi' : ''}`}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>
      <div className="sig-card-body">
        {item.id === 'mugeunji-zzajang' && <span className="sig-main-badge">대표 메뉴</span>}
        <h3 className="sig-item-name">{item.name}</h3>
        {item.subTitle && <p className="sig-item-subtitle">{item.subTitle}</p>}
        {item.id === 'mugeunji-zzajang' && (
          <div className="mugeunji-mobile-heading">
            <span>개운한 묵은지에 싸 먹는</span>
            <strong>묵은지 쌈 돌짜장</strong>
          </div>
        )}
        {item.id === 'maninsan-galbi' && (
          <div className="galbi-mobile-intro">
            <p className="galbi-mobile-heading">돌짜장과 <span>찰떡궁합</span></p>
            <p className="galbi-mobile-description">
              한돈 인증 돼지갈비와 파채를 함께 먹는 <strong>부드럽고 맵칼한 갈비찜</strong>
            </p>
          </div>
        )}
        <p className={`sig-item-desc ${item.id === 'maninsan-galbi' ? 'galbi-desktop-description' : ''}`}>
          {renderSignatureDescription(item)}
        </p>
      </div>
    </div>
  );

  return (
    <section id="menu" className="menu-draft-section section-padding">
      <div className="container">
        <div className="menu-header-row animate-fade-in-up">
          <div className="menu-header-left">
            <span className="menu-label signature-menu-label">산내돌짜장의 한식 짜장면</span>
            <h2 className="menu-headline signature-intro-headline">
              뜨거운 돌판에 담아내는{' '}<br className="menu-mobile-break" />
              <span className="signature-heading-emphasis">한식 돌짜장</span>
            </h2>
          </div>
        </div>

        <div className="signature-cards-layout animate-fade-in">
          {signatureCards.map(renderSignatureCard)}
        </div>

        <div className="menu-closing-statement text-center animate-fade-in-up">
          <div className="closing-row">
            <span className="closing-phrase closing-phrase-first">
              <span className="closing-line-plain">입은</span>{' '}
              <span className="closing-line-warm">즐겁게,</span>
            </span>
            <span className="closing-phrase closing-phrase-second">
              <span className="closing-line-plain">속은</span>{' '}
              <span className="closing-line-red">편하게</span>
            </span>
          </div>
        </div>

        <div id="set-menu" className="set-menu-block">
          <div className="menu-header-row animate-fade-in-up">
            <div className="menu-header-left">
              <h2 className="menu-headline set-menu-headline">
                돌짜장과 <span className="set-menu-heading-emphasis">둥지 갈비찜</span>을 함께
              </h2>
              <p className="set-menu-sizes">세트, 이렇게 고르시면 됩니다.</p>
            </div>
          </div>

          <div className="set-picker animate-fade-in">
            <img
              src="/images/set-mugeunji.webp"
              alt="묵은지 쌈 돌짜장과 만인산 둥지 갈비찜이 함께 나온 세트"
              width="1200"
              height="800"
              loading="lazy"
              className="set-picker-photo"
            />
            <div className="set-picker-body">
              <h3 className="set-picker-title">1. 돌짜장을 고릅니다</h3>
              <ul className="set-choices">
                {setChoices.map((choice) => (
                  <li key={choice.id} className="set-choice">
                    <span className="set-choice-photo">
                      <img src={choice.image} alt={choice.name} loading="lazy" style={{ objectPosition: choice.imagePosition, transform: `scale(${choice.imageScale})` }} />
                    </span>
                    <strong>{choice.name}</strong>
                    <span className="set-choice-desc">{choice.description}</span>
                  </li>
                ))}
              </ul>
              <h3 className="set-picker-title set-picker-next">2. 인원을 고릅니다</h3>
              <p className="set-options">2인 · 3인 · 4인</p>
              <h3 className="set-picker-title set-picker-next">3. 갈비찜 크기를 고릅니다</h3>
              <p className="set-options">소 · 중 · 대</p>
              <div className="set-examples">
                <p>192시간 숙성 돌짜장으로 고르면</p>
                <dl>
                  <div><dt>2인 + 갈비찜(소)</dt><dd>49,000원</dd></div>
                  <div><dt>3인 + 갈비찜(중)</dt><dd>68,000원</dd></div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div id="side-menu" className="side-menu-block">
          <div className="menu-header-row animate-fade-in-up">
            <div className="menu-header-left">
              <h2 className="menu-headline side-menu-title">
                함께하면 더 좋은{' '}
                <span className="side-menu-title-emphasis">사이드 메뉴</span>
              </h2>
            </div>
          </div>

          <div className="side-cards-grid animate-fade-in">
            {sideMenuItems.map((side) => (
              <div key={side.id} className="side-card-item">
                <div className="side-photo-box">
                  <img
                    src={side.image}
                    loading="lazy"
                    alt={side.name}
                    className="side-card-img"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
                <div className="side-card-body">
                  <h3 className="side-item-name">{side.name}</h3>
                  {side.id === 'side-pancake' && (
                    <p className="side-pancake-subtitle">
                      직접 부쳐 먹는 재미. <span>SELF</span> 김치부침개.
                    </p>
                  )}
                  <p className={`side-item-desc ${side.id === 'side-pancake' ? 'side-pancake-desc' : ''} ${side.id === 'side-rice' ? 'side-rice-desc' : ''} ${side.id === 'side-cabbage' ? 'side-cabbage-desc' : ''}`}>
                    {renderSideDescription(side)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="free-block">
          <h2 className="free-title">짜장면 시켰을 뿐인데,<br />부침개부터 부칩니다</h2>
          <ul className="free-list">
            <li><strong>김치부침개 반죽</strong><span>테이블당 하나</span></li>
            <li><strong>상황차</strong><span>셀프</span></li>
            <li><strong>커피</strong><span>셀프</span></li>
            <li><strong>강냉이</strong><span>셀프</span></li>
          </ul>
          <p className="free-note">네 가지 모두 <strong>무료</strong>로 드립니다.</p>
        </div>

        <MenuBoard />
      </div>

      <style>{`
        .menu-draft-section {
          background-color: var(--brand-section-bg);
          padding: 100px 0 110px 0;
          position: relative;
          border-top: 1px solid var(--brand-section-divider);
        }

        .menu-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 48px;
        }

        .menu-label {
          font-size: 13.5px;
          font-weight: 800;
          color: var(--brand-card-accent);
          letter-spacing: 1.8px;
          margin-bottom: 12px;
          display: inline-block;
        }

        .menu-headline {
          font-size: 46px;
          font-weight: 900;
          line-height: 1.22;
          color: var(--brand-card-title);
          letter-spacing: -1.2px;
          margin: 0;
          word-break: keep-all;
        }

        .side-menu-title {
          width: 100%;
          font-size: clamp(17px, calc(7.04vw - 2.8px), 46px);
          font-weight: 700;
          text-align: center;
          white-space: nowrap;
        }

        .side-menu-title-emphasis {
          color: #9B3A2E;
          font-size: 1.15em;
          font-weight: 700;
        }

        .signature-intro-headline, .set-menu-headline { white-space: nowrap; }
        .menu-mobile-break { display: none; }

        .menu-guide-text {
          font-size: 14px;
          color: var(--brand-card-body);
          letter-spacing: -0.3px;
          margin: 0;
        }

        /* Signature Cards Grid */
        .signature-cards-layout {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
          margin-bottom: 75px;
          width: 100%;
          max-width: 1200px;
          margin-left: auto;
          margin-right: auto;
        }

        .signature-cards-layout .signature-card-mugeunji {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
        }

        .signature-card, .set-card-item, .side-card-item {
          background-color: var(--brand-card-frame);
          border: 1px solid var(--brand-card-border);
          border-radius: 22px;
          overflow: hidden;
          box-shadow: var(--brand-card-shadow);
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .signature-card:hover, .set-card-item:hover, .side-card-item:hover {
          transform: translateY(-5px);
          box-shadow: var(--brand-card-shadow-hover);
        }

        .sig-photo-box {
          height: 250px;
          position: relative;
          background-color: var(--brand-photo-surface);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
        }

        .set-photo-box {
          aspect-ratio: 3 / 2;
          position: relative;
          background-color: var(--brand-photo-surface);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
        }

        .side-photo-box {
          aspect-ratio: 3 / 2;
          position: relative;
          background-color: var(--brand-photo-surface);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          overflow: hidden;
        }

        .sig-card-img, .set-card-img, .side-card-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 1;
          filter: saturate(0.85);
          transition: opacity 0.3s ease, transform 0.4s ease;
        }

        .set-card-img {
          object-fit: cover;
          object-position: center;
        }

        .signature-card:hover .sig-card-img,
        .set-card-item:hover .set-card-img,
        .side-card-item:hover .side-card-img {
          opacity: 0.4;
          transform: scale(1.05);
        }

        .set-card-item:hover .set-card-img {
          opacity: 1;
          transform: none;
        }

        .side-card-item:hover .side-card-img {
          opacity: 1;
          transform: none;
        }

        .sig-card-img-featured {
          opacity: 1;
          object-position: center 45%;
        }

        .sig-card-img-chubu {
          object-fit: cover;
          object-position: center;
        }

        .sig-card-img-mugeunji {
          opacity: 1;
          object-fit: cover;
          object-position: center;
        }

        .sig-card-img-galbi {
          opacity: 1;
          object-fit: cover;
          object-position: center;
        }

        .signature-card:hover .sig-card-img-featured {
          opacity: 1;
        }

        .sig-photo-overlay, .set-photo-overlay, .side-photo-overlay {
          position: relative;
          z-index: 2;
          padding: 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }

        .sig-photo-title, .set-photo-title, .side-photo-title {
          font-size: 13.5px;
          font-weight: 700;
          color: var(--brand-card-title);
          letter-spacing: -0.2px;
        }

        .sig-photo-name, .set-photo-name, .side-photo-name {
          font-size: 12px;
          color: var(--brand-card-body);
          letter-spacing: -0.2px;
        }

        .sig-card-body {
          padding: 24px 20px 22px 20px;
          background-color: var(--brand-card-surface);
          flex: 1;
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .signature-card-mugeunji .sig-photo-box { height: 400px; }
        .signature-card-mugeunji .sig-card-body {
          justify-content: center;
          padding: 40px;
        }
        .signature-card-mugeunji .sig-item-name { font-size: 30px; }
        .signature-card-mugeunji .sig-item-subtitle { font-size: 16px; word-break: keep-all; }
        .signature-card-mugeunji .sig-item-desc { font-size: 16px; }

        .sig-main-badge {
          align-self: flex-start;
          margin-bottom: 14px;
          padding: 5px 13px;
          border-radius: 20px;
          background: var(--brand-card-accent);
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.4;
        }

        .signature-description-mobile { display: none; }
        .galbi-mobile-intro { display: none; }
        .mugeunji-mobile-heading { display: none; }

        .set-card-body {
          padding: 24px 20px 22px 20px;
          background-color: var(--brand-card-surface);
          flex: 1;
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .side-card-body {
          padding: 22px 20px 24px 20px;
          background-color: var(--brand-card-surface);
          flex: 1;
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .sig-item-name, .set-item-name, .side-item-name {
          font-size: 18px;
          font-weight: 800;
          color: var(--brand-card-title);
          margin-bottom: 8px;
          letter-spacing: -0.4px;
        }

        .sig-item-subtitle, .set-item-subtitle {
          font-size: 13.5px;
          font-weight: 700;
          color: var(--brand-card-accent);
          margin-bottom: 12px;
          line-height: 1.45;
          letter-spacing: -0.3px;
        }

        .aged-subtitle-emphasis { font-weight: 800; }

        .sig-item-desc {
          font-size: 13px;
          color: var(--brand-card-body);
          line-height: 1.6;
          margin-bottom: 0;
          letter-spacing: -0.2px;
          word-break: keep-all;
        }

        .galbi-desktop-description .signature-desc-emphasis { font-weight: 700; }

        .set-item-desc {
          font-size: 13px;
          color: var(--brand-card-body);
          line-height: 1.6;
          margin-bottom: 18px;
          letter-spacing: -0.2px;
          flex: 1;
        }

        .set-desc-emphasis {
          display: block;
          color: var(--brand-card-body);
          font-weight: 600;
        }

        .side-item-desc {
          font-size: 13.5px;
          color: var(--brand-card-body);
          line-height: 1.55;
          margin: 0;
          letter-spacing: -0.2px;
        }

        .side-pancake-subtitle,
        .side-pancake-subtitle span { display: none; }
        .side-pancake-desc { white-space: nowrap; }
        .side-cabbage-desc { word-break: keep-all; }

        .set-price-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12.5px;
          font-weight: 600;
          color: var(--brand-card-body);
          background-color: var(--brand-card-frame);
          padding: 6px 12px;
          border-radius: 12px;
          border: 1px solid var(--brand-card-border);
          align-self: flex-start;
        }

        .set-badge-label {
          color: var(--brand-card-body);
        }

        .set-badge-value {
          color: var(--brand-card-accent);
          font-weight: 800;
        }

        /* Middle Closing Statement */
        .menu-closing-statement {
          margin-bottom: 90px;
          padding-top: 10px;
        }

        .closing-row {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          white-space: nowrap;
        }

        .closing-phrase {
          flex: 0 0 auto;
          font-size: clamp(22px, calc(2.5vw + 13px), 34px);
          font-weight: 400;
          font-family: var(--font-base);
          line-height: 1.35;
          letter-spacing: 0;
        }

        .closing-phrase-second { margin-left: clamp(14px, calc(1.43vw + 8.85px), 20px); }
        .closing-line-plain { color: #382B23; font-weight: 400; }
        .closing-line-warm { color: #6B5143; font-weight: 700; }
        .closing-line-red { color: #9B3A2E; font-weight: 700; }

        /* Set & Side Menu Blocks */
        .set-menu-sizes {
          margin: 12px 0 0;
          color: var(--brand-card-body);
          font-size: 20px;
          font-weight: 600;
          line-height: 1.5;
        }

        .set-menu-block {
          padding-top: 20px;
          margin-bottom: 85px;
          border-top: 1px dashed var(--brand-section-divider);
        }

        .side-menu-block {
          padding-top: 20px;
          border-top: 1px dashed var(--brand-section-divider);
        }

        .set-cards-grid, .side-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        .set-picker {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          overflow: hidden;
          border: 1px solid var(--brand-card-border);
          border-radius: 22px;
          background: var(--brand-card-surface);
          box-shadow: var(--brand-card-shadow);
        }
        .set-picker-photo { display: block; width: 100%; height: 100%; object-fit: cover; filter: saturate(0.85); }
        .set-picker-body { padding: 30px; }
        .set-picker-title { margin: 0 0 18px; color: var(--brand-card-title); font-size: 22px; font-weight: 800; letter-spacing: -0.4px; }
        .set-picker-next { margin: 24px 0 4px; }
        .set-options { margin: 0; color: var(--brand-card-accent); font-size: 18px; font-weight: 700; }
        .set-examples { margin-top: 24px; padding: 16px 18px; border-radius: 14px; background: #fffdf8; color: var(--brand-card-title); }
        .set-examples p { margin: 0 0 6px; color: var(--brand-card-body); font-size: 14px; }
        .set-examples dl { margin: 0; }
        .set-examples dl div { display: flex; justify-content: space-between; gap: 12px; padding: 5px 0; font-size: 16px; }
        .set-examples dd { margin: 0; font-weight: 800; white-space: nowrap; }

        .free-block { margin-top: 85px; padding: 36px 28px; border-radius: 22px; background: var(--brand-card-surface); border: 1px solid var(--brand-card-border); text-align: center; }
        .free-title { margin: 0 0 24px; color: var(--brand-card-title); font-size: 34px; font-weight: 900; line-height: 1.3; letter-spacing: -0.8px; word-break: keep-all; }
        .free-list { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin: 0; padding: 0; list-style: none; }
        .free-list li { display: flex; flex-direction: column; gap: 4px; padding: 16px 8px; border-radius: 14px; background: #fffdf8; }
        .free-list strong { color: var(--brand-card-title); font-size: 17px; word-break: keep-all; }
        .free-list span { color: var(--brand-card-body); font-size: 14px; }
        .free-note { margin: 18px 0 0; color: var(--brand-card-body); font-size: 17px; }
        .free-note strong { color: var(--brand-card-accent); }

        .set-choices { display: grid; gap: 14px; margin: 0; padding: 0; list-style: none; }
        .set-choice { display: grid; grid-template-columns: 112px minmax(0, 1fr); align-content: center; column-gap: 16px; }
        .set-choice-photo { display: block; grid-row: 1 / span 2; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 14px; }
        .set-choice-photo img { display: block; width: 100%; height: 100%; object-fit: cover; filter: saturate(0.85); }
        .set-choice strong { align-self: end; color: var(--brand-card-title); font-size: 16px; line-height: 1.35; letter-spacing: -0.4px; word-break: keep-all; }
        .set-choice-desc { text-wrap: balance; margin-top: 4px; color: var(--brand-card-body); font-size: 14px; line-height: 1.5; word-break: keep-all; }

        @media (max-width: 1024px) {
          .menu-headline {
            font-size: 38px;
          }
          .signature-cards-layout {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .set-cards-grid, .side-cards-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .menu-header-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .menu-headline {
            font-size: 30px;
          }
        }

        @media (max-width: 767px) {
          .menu-draft-section { padding: 24px 0; }
          .signature-cards-layout { margin-bottom: 0; }
          .signature-card-mugeunji .sig-item-name,
          .signature-card-mugeunji .sig-item-subtitle { display: none; }
          .signature-card-galbi .sig-item-subtitle,
          .signature-card-galbi .galbi-desktop-description { display: none; }
          .signature-card-galbi .galbi-mobile-intro { display: block; }
          .galbi-mobile-heading {
            margin: 0 0 8px;
            color: var(--brand-card-body);
            font-size: 14.5px;
            font-weight: 700;
            line-height: 1.45;
            letter-spacing: 0;
            word-break: keep-all;
            overflow-wrap: normal;
          }
          .galbi-mobile-heading span { color: var(--brand-card-accent); }
          .galbi-mobile-description {
            margin: 0 0 12px;
            color: var(--brand-card-body);
            font-size: 15px;
            font-weight: 400;
            line-height: 1.65;
            letter-spacing: 0;
            word-break: keep-all;
          }
          .galbi-mobile-description strong { font-weight: 700; }
          .mugeunji-mobile-heading {
            display: flex;
            flex-direction: column;
            gap: 4px;
            margin-bottom: 12px;
          }
          .mugeunji-mobile-heading span {
            color: var(--brand-card-accent);
            font-size: 14.5px;
            font-weight: 600;
            line-height: 1.45;
            letter-spacing: 0;
            word-break: keep-all;
            overflow-wrap: normal;
          }
          .mugeunji-mobile-heading strong {
            color: var(--brand-card-title);
            font-size: 18px;
            font-weight: 800;
            line-height: 1.35;
            letter-spacing: -0.4px;
            word-break: keep-all;
            overflow-wrap: normal;
          }
          .menu-closing-statement {
            margin: 0;
            padding: 32px 0;
          }
          .set-menu-block {
            padding-top: 22px;
            margin-bottom: 32px;
          }
          .side-menu-block { padding-top: 22px; }

          .side-pancake-subtitle {
            display: block;
            margin: 0 0 8px;
            color: var(--brand-card-body);
            font-size: 14.5px;
            font-weight: 600;
            line-height: 1.45;
            letter-spacing: -0.3px;
            white-space: normal;
            word-break: keep-all;
            overflow-wrap: normal;
          }

          .side-pancake-desc {
            white-space: normal;
            word-break: keep-all;
            overflow-wrap: normal;
          }
          .side-pancake-subtitle span {
            display: inline;
            color: var(--brand-card-accent);
            font-weight: 700;
          }

          .menu-label {
            font-size: 14px;
            font-weight: 600;
            letter-spacing: 0;
            margin-bottom: 12px;
          }

          .signature-menu-label {
            color: var(--brand-card-accent);
            font-size: 20px;
            font-weight: 600;
          }

          .side-menu-block .menu-label {
            color: var(--brand-card-accent);
            font-size: 20px;
            font-weight: 600;
          }

          .menu-headline {
            font-size: 28px;
            font-weight: 700;
            line-height: 1.35;
            letter-spacing: 0;
            overflow-wrap: normal;
            word-break: keep-all;
          }

          .side-menu-title {
            font-size: clamp(17px, calc(7.04vw - 2.8px), 46px);
            font-weight: 700;
            line-height: 1.35;
            text-align: center;
          }

          .signature-intro-headline, .set-menu-headline { font-size: clamp(18px, 7vw, 28px); }
          .set-menu-sizes { margin-top: 8px; font-size: 17px; }
          .menu-mobile-break { display: initial; }

          .signature-heading-emphasis { color: #9B3A2E; }
          .set-menu-heading-emphasis { color: #9B3A2E; }
          .side-menu-heading-emphasis { color: #9B3A2E; }

          .signature-cards-layout { gap: 12px; }
          .signature-cards-layout .signature-card-mugeunji { display: flex; }

          .sig-photo-box {
            height: auto;
            aspect-ratio: 3 / 2;
          }

          .set-cards-grid,
          .side-cards-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 20px;
          }

          .set-card-body .set-item-desc {
            font-size: 13.5px;
            line-height: 1.6;
          }

          .sig-card-body,
          .set-card-body,
          .side-card-body {
            padding: 20px;
          }

          .sig-item-name,
          .set-item-name,
          .side-item-name {
            font-size: 18px;
            word-break: keep-all;
            overflow-wrap: normal;
          }

          .sig-item-desc,
          .set-item-desc,
          .side-item-desc {
            font-size: 15px;
            line-height: 1.65;
            word-break: keep-all;
            overflow-wrap: normal;
          }

          .signature-card-mugeunji .sig-photo-box { height: auto; aspect-ratio: 5 / 4; }
          .signature-card-mugeunji .sig-card-body { padding: 20px; }
          .signature-card-mugeunji .sig-item-desc { font-size: 15px; }
          .mugeunji-mobile-heading strong { font-size: 24px; }
          .sig-main-badge { margin-bottom: 10px; }

          .signature-card:not(.signature-card-mugeunji) .sig-photo-box { aspect-ratio: 1 / 1; }
          .signature-card:not(.signature-card-mugeunji) .sig-card-body { padding: 14px 13px 16px; }
          .signature-card:not(.signature-card-mugeunji) .sig-item-name { font-size: 16.5px; line-height: 1.35; }
          .signature-card:not(.signature-card-mugeunji) .sig-item-subtitle,
          .signature-card-galbi .galbi-mobile-heading { margin-bottom: 6px; font-size: 13.5px; }
          .signature-card:not(.signature-card-mugeunji) .sig-item-desc,
          .signature-card-galbi .galbi-mobile-description { margin-bottom: 0; font-size: 14px; line-height: 1.55; }

          .free-block { margin-top: 36px; padding: 26px 16px; }
          .free-title { margin-bottom: 18px; font-size: 26px; }
          .free-list { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
          .set-picker { display: block; }
          .set-picker-photo { height: auto; aspect-ratio: 3 / 2; }
          .set-picker-body { padding: 20px 16px 22px; }
          .set-picker-title { margin-bottom: 14px; font-size: 20px; }
          .set-choices { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 12px; }
          .set-choice { display: flex; flex-direction: column; }
          .set-choice-photo { margin-bottom: 10px; }
          .set-choice strong { align-self: auto; }

          .signature-description-desktop { display: none; }
          .signature-description-mobile { display: inline; }
          .signature-desc-emphasis { font-weight: 700; }
          .side-desc-emphasis { font-weight: 700; }
          .side-cabbage-desc {
            font-size: clamp(13px, calc(5vw - 3px), 15px);
          }
          .side-rice-desc {
            word-break: keep-all;
            overflow-wrap: normal;
            font-size: clamp(11px, calc(4.8077vw - 4.3788px), 15px);
          }

          .sig-item-subtitle,
          .set-item-subtitle {
            font-size: 14.5px;
            word-break: keep-all;
            overflow-wrap: normal;
          }

          .closing-row {
            width: calc(100% + 40px);
            margin-left: -20px;
            padding-inline: clamp(4px, 1.5vw, 8px);
            box-sizing: border-box;
            gap: 0;
          }

          .closing-phrase {
            font-family: 'Noto Serif KR', 'Nanum Myeongjo', Batang, serif;
            font-weight: 500;
            line-height: 1.35;
            letter-spacing: 0;
            white-space: nowrap;
          }

          .menu-closing-statement .closing-line-warm,
          .menu-closing-statement .closing-line-red {
            color: #9B3A2E;
            font-weight: 700;
          }
        }

      `}</style>
    </section>
  );
}
