import React from 'react';
import VisitCta from './VisitCta';

export default function WhySannae() {
  const reasons = [
    {
      id: 2,
      image: '/images/why-mugeunji-full.webp',
      imageAlt: '짜장면과 버섯, 파채를 묵은지로 감싸 젓가락으로 든 모습',
      imagePosition: 'center 72%',
      tallPhoto: true,
      title: '비벼 먹고, 싸 먹는 한식 쌈 돌짜장',
      desc: '맛을 따라 하기보다 맛있게 먹는 방법을 만듭니다. 짜장면을 맵칼한 갈비 양념에 비빈 뒤, 갈빗살과 파채를 올려 개운한 묵은지에 말아 드십니다.'
    },
    {
      id: 1,
      image: '/images/why-family.webp',
      imageAlt: '산내돌짜장 카운터 앞에서 함께 엄지를 든 할아버지와 손녀',
      imagePosition: 'center 30%',
      title: '한옥에서 즐기는 가족 외식',
      desc: '부모님과 아이가 함께 오기 좋습니다. 유아의자도 있습니다.'
    },
    {
      id: 3,
      image: '/images/why-parking.webp',
      imageAlt: '산내돌짜장 한옥 매장 앞 넓은 주차 공간',
      imagePosition: 'center 55%',
      title: '넓은 주차장, 주차 무료',
      desc: '주차 걱정 없이 편하게 오실 수 있습니다.'
    },
    {
      id: 4,
      image: '/images/why-nearby.webp',
      imageAlt: '상소동 산림욕장 돌탑과 만인산 자연휴양림 연못 이미지',
      imagePosition: 'center center',
      title: '대전 동구 8경과 함께',
      desc: '상소동 산림욕장과 만인산 자연휴양림이 차로 약 5분 거리입니다.'
    }
  ];

  const reasonDescriptionEmphasis = {
    1: '부모님과 아이가 함께',
    2: '맛있게 먹는 방법',
    3: '편하게 오실 수',
    4: '차로 약 5분'
  };

  const renderReasonDescription = (item) => {
    const phrase = reasonDescriptionEmphasis[item.id];
    const phraseIndex = item.desc.indexOf(phrase);
    if (phraseIndex < 0) return item.desc;

    return (
      <>
        {item.desc.slice(0, phraseIndex)}
        <span className="why-desc-emphasis">{phrase}</span>
        {item.desc.slice(phraseIndex + phrase.length)}
      </>
    );
  };

  return (
    <section className="why-sannae-section section-padding">
      <div className="container">
        {/* Header Row */}
        <div className="why-header-row animate-fade-in-up">
          <div className="why-header-left">
            <span className="why-label">산내돌짜장 나들이</span>
            <h2 className="why-headline">
              한 끼를 위해<br />
              일부러 찾아오는 이유
            </h2>
          </div>
          <div className="why-header-right">
            <p className="why-guide-text"></p>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="why-cards-grid animate-fade-in">
          {reasons.map((item) => (
            <div key={item.id} className="why-card">
              <div className={item.tallPhoto ? 'why-photo-box why-photo-tall' : 'why-photo-box'}>
                <img src={item.image} alt={item.imageAlt} style={{ objectPosition: item.imagePosition }} loading="lazy" />
              </div>

              {/* Text Info */}
              <div className="why-card-body">
                <h3 className="why-item-title">{item.title}</h3>
                <p className="why-item-desc">{renderReasonDescription(item)}</p>
              </div>
            </div>
          ))}
        </div>
        <VisitCta title="나들이 다녀오는 길, 점심은 여기서" />
      </div>

      <style>{`
        .why-sannae-section {
          background-color: var(--brand-section-bg);
          padding: 100px 0 110px 0;
          position: relative;
          border-top: 1px solid var(--brand-section-divider);
        }

        .why-header-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 48px;
        }

        .why-label {
          font-size: 13.5px;
          font-weight: 800;
          color: var(--brand-card-accent);
          letter-spacing: 1.8px;
          margin-bottom: 12px;
          display: inline-block;
        }

        .why-headline {
          font-size: 46px;
          font-weight: 900;
          line-height: 1.22;
          color: var(--brand-card-title);
          letter-spacing: -1.2px;
          margin: 0;
          word-break: keep-all;
        }

        .why-guide-text {
          font-size: 14px;
          color: var(--brand-card-body);
          letter-spacing: -0.3px;
          margin: 0;
        }

        /* 4 Cards Grid */
        .why-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .why-card {
          background-color: var(--brand-card-frame);
          border: 1px solid var(--brand-card-border);
          border-radius: 22px;
          overflow: hidden;
          box-shadow: var(--brand-card-shadow);
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .why-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--brand-card-shadow-hover);
        }

        .why-photo-box {
          height: 165px;
          background-color: var(--brand-photo-surface);
          overflow: hidden;
        }

        .why-photo-box img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .why-card-body {
          padding: 24px 20px 24px 20px;
          background-color: var(--brand-card-surface);
          flex: 1;
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .why-item-title {
          word-break: keep-all;
          font-size: 17.5px;
          font-weight: 800;
          color: var(--brand-card-title);
          margin-bottom: 10px;
          letter-spacing: -0.4px;
          line-height: 1.35;
        }

        .why-item-desc {
          word-break: keep-all;
          font-size: 13.5px;
          color: var(--brand-card-body);
          line-height: 1.55;
          margin: 0;
          letter-spacing: -0.2px;
        }

        @media (max-width: 1024px) {
          .why-headline {
            font-size: 38px;
          }
          .why-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 767px) {
          .why-sannae-section { padding: 24px 0; }
          .why-desc-emphasis { font-weight: 700; }

          .why-label {
            color: var(--brand-card-accent);
            font-size: 20px;
            font-weight: 600;
            letter-spacing: 0;
            margin-bottom: 12px;
          }

          .why-header-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .why-headline {
            font-size: 28px;
            font-weight: 700;
            line-height: 1.35;
            letter-spacing: 0;
            overflow-wrap: normal;
            word-break: keep-all;
          }
          .why-guide-text {
            font-size: 16px;
            font-weight: 400;
            line-height: 1.65;
          }
          .why-cards-grid {
            grid-template-columns: 1fr;
          }
          .why-photo-box {
            height: auto;
            aspect-ratio: 16 / 10;
          }
          .why-photo-tall {
            aspect-ratio: 1 / 1;
          }
          .why-card-body {
            padding: 20px;
          }
          .why-item-title {
            font-size: 19px;
            word-break: keep-all;
            overflow-wrap: normal;
          }
          .why-item-desc {
            font-size: 15px;
            line-height: 1.6;
            word-break: keep-all;
            overflow-wrap: normal;
          }
        }
      `}</style>
    </section>
  );
}
