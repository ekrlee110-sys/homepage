import React from 'react';
import { ArrowUpRight, BookOpen, Instagram, MapPin, Music2, Youtube } from 'lucide-react';
import { channelUrls } from '../data/store';

// 손님이 매장을 더 알아보는 순서대로 놓는다. 주소가 비어 있으면 단추를 보여 주지 않는다.
const channels = [
  { name: '네이버 플레이스', desc: '매장 사진과 손님 후기', url: channelUrls.naverPlace, Icon: MapPin, main: true },
  { name: '네이버 블로그', desc: '메뉴와 먹는 법 자세히', url: channelUrls.blog, Icon: BookOpen },
  { name: '인스타그램', desc: '음식 사진과 짧은 영상', url: channelUrls.instagram, Icon: Instagram },
  { name: '유튜브', desc: '뜨거운 돌판을 영상으로', url: channelUrls.youtube, Icon: Youtube },
  { name: '틱톡', desc: '가볍게 보는 짧은 영상', url: channelUrls.tiktok, Icon: Music2 },
];

export default function Social() {
  return (
    <section id="social" className="social-section">
      <div className="container">
        <h2 className="social-title">더 궁금하시면<br />사진과 영상으로 먼저 보세요</h2>
        <div className="social-list">
          {channels.filter(({ url }) => url).map(({ name, desc, url, Icon, main }) => (
            <a key={name} className={main ? 'social-link social-link-main' : 'social-link'} href={url} target="_blank" rel="noopener noreferrer">
              <Icon size={24} aria-hidden="true" />
              <span><strong>{name}</strong><small>{desc}</small></span>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <style>{`
        .social-section { padding: 70px 0; background: #fbf8f3; border-top: 1px solid var(--brand-section-divider); scroll-margin-top: 80px; word-break: keep-all; }
        .social-title { margin: 0 0 26px; color: #2b1e16; font-size: 34px; font-weight: 800; line-height: 1.35; letter-spacing: -0.8px; }
        .social-list { display: flex; flex-wrap: wrap; gap: 14px; }
        .social-link { flex: 1 1 200px; display: flex; align-items: center; gap: 13px; min-height: 78px; padding: 14px 16px; border: 1px solid #e4d9cb; border-radius: 14px; background: #ffffff; color: #2b1e16; }
        .social-link > svg { flex: none; color: #8c2d19; }
        .social-link span { flex: 1; min-width: 0; }
        .social-link strong { display: block; font-size: 17px; font-weight: 800; line-height: 1.4; }
        .social-link small { display: block; color: #55443b; font-size: 14px; line-height: 1.45; }
        .social-link-main { border: 2px solid #8c2d19; background: #fff6ea; }
        @media (max-width: 767px) {
          .social-section { padding: 36px 0; }
          .social-title { margin-bottom: 18px; font-size: 24px; }
          .social-list { flex-direction: column; gap: 9px; }
          .social-link { flex: none; min-height: 64px; padding: 9px 16px; }
          .social-link small { font-size: 14.5px; }
        }
      `}</style>
    </section>
  );
}
