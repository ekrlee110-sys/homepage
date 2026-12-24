import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Menu as MenuIcon, UserCheck, LogOut, X } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { NAVER_PLACE_URL } from '../data/store';
import logoImg from '../assets/logo.png';

// 휴대폰에서 아래로 내렸을 때의 얇은 상단 줄 높이. 아래 CSS와 함께 쓴다.
const COMPACT_HEADER_HEIGHT = 54;

export default function Navbar({ onOpenAuth }) {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const [user, setUser] = useState(null);
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // 접히는 지점과 펴지는 지점을 다르게 두어 경계에서 깜빡이지 않게 한다.
  useEffect(() => {
    const onScroll = () => setCompact((current) => window.scrollY > (current ? 40 : 120));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // 펼친 메뉴는 다시 내려 읽기 시작하거나 Esc를 누르면 닫힌다.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const openedAt = window.scrollY;
    const onScroll = () => { if (Math.abs(window.scrollY - openedAt) > 60) setMenuOpen(false); };
    const onKeyDown = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth events
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  // Do not show user navbar in admin pages
  if (isAdmin) return null;

  const scrollToSection = (event, id) => {
    const element = document.getElementById(id);
    if (element) {
      event.preventDefault();
      setMenuOpen(false);
      const header = document.querySelector('.navbar-container');
      const headerHeight = window.matchMedia('(max-width: 860px)').matches ? COMPACT_HEADER_HEIGHT : (header?.offsetHeight || 75);
      const top = element.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  return (
    <nav className={`navbar-container glass-panel ${compact ? 'nav-compact' : ''} ${menuOpen ? 'nav-menu-open' : ''}`} aria-label="주요 메뉴">
      <div className="navbar-content container">
        <Link to="/" className="nav-logo">
          <img src={logoImg} alt="산내돌짜장 로고" className="logo-img" width="320" height="320" />
        </Link>

        <span className="nav-brand-copy">대한민국 최초 <strong>한식</strong> 짜장면</span>

        <button
          type="button"
          className="nav-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-shortcuts"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <MenuIcon size={20} aria-hidden="true" />}
          <span>{menuOpen ? '닫기' : '메뉴'}</span>
        </button>

        <div className="nav-actions">
          {user ? (
            <div className="user-nav-info">
              <span className="user-email-tag">{user.user_metadata?.name || user.email.split('@')[0]}님</span>
              <button className="nav-auth-btn logout-btn" onClick={handleLogout}>
                <LogOut size={15} />
                <span>로그아웃</span>
              </button>
            </div>
          ) : (
            <button className="nav-auth-text-btn" onClick={onOpenAuth}>
              <UserCheck size={16} />
              <span>로그인</span>
            </button>
          )}

          <a
            href={NAVER_PLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-map-btn"
          >
            <MapPin size={15} />
            <span>길찾기</span>
          </a>
        </div>
      </div>

      <div className="nav-links-row">
        <div className="nav-links">
          <a href="#story" onClick={(event) => scrollToSection(event, 'story')} className="nav-link-btn">브랜드 이야기</a>
          <a href="#philosophy" onClick={(event) => scrollToSection(event, 'philosophy')} className="nav-link-btn">산내돌짜장의 다른 5가지</a>
          <a href="#menu" onClick={(event) => scrollToSection(event, 'menu')} className="nav-link-btn">대표 메뉴</a>
          <a href="#set-menu" onClick={(event) => scrollToSection(event, 'set-menu')} className="nav-link-btn">세트 메뉴</a>
          <a href="#trust" onClick={(event) => scrollToSection(event, 'trust')} className="nav-link-btn">인증과 신뢰</a>
          <a href="#social" onClick={(event) => scrollToSection(event, 'social')} className="nav-link-btn">영상·소식</a>
          <a href="#faq" onClick={(event) => scrollToSection(event, 'faq')} className="nav-link-btn">자주 묻는 질문</a>
          <a href="#reservation" onClick={(event) => scrollToSection(event, 'reservation')} className="nav-link-btn">오시는 길</a>
        </div>
      </div>

      <div id="mobile-shortcuts" className="mobile-shortcuts container" aria-label="내용 바로가기">
        {[
          ['story', '브랜드 이야기'],
          ['menu', '대표 메뉴'],
          ['philosophy', '다른 5가지'],
          ['trust', '인증·방송'],
          ['trust-sharing', '나눔·후원'],
          ['reservation', '매장 안내'],
        ].map(([id, label]) => (
          <a href={`#${id}`} key={id} onClick={(event) => scrollToSection(event, id)}>{label}</a>
        ))}
      </div>

      <style>{`
        .navbar-container {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          display: flex;
          flex-direction: column;
          background: rgba(251, 248, 243, 0.94);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(197, 168, 128, 0.25);
          box-shadow: 0 2px 10px rgba(43, 30, 22, 0.04);
        }

        .navbar-content {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          max-width: none;
          height: 112px;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          flex: 0 0 auto;
          text-decoration: none;
        }

        .nav-brand-copy {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          color: #3b2c25;
          font-size: clamp(38px, calc((100vw - 420px) / 10.9), 100px);
          font-weight: 800;
          line-height: 1;
          white-space: nowrap;
        }

        .nav-brand-copy strong {
          color: #9B3A2E;
          font-weight: inherit;
        }

        .logo-img {
          width: 38px;
          height: 38px;
          object-fit: cover;
          border-radius: 50%;
          transition: transform 0.2s ease;
          box-shadow: 0 2px 8px rgba(43, 30, 22, 0.08);
        }

        .nav-logo:hover .logo-img {
          transform: scale(1.06);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .nav-links-row {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 46px;
        }

        .nav-link-btn {
          background: none;
          border: none;
          font-size: 14.5px;
          line-height: normal;
          font-weight: 600;
          color: #3b2c25;
          cursor: pointer;
          padding: 6px 2px;
          position: relative;
          transition: color 0.2s ease;
          letter-spacing: -0.3px;
        }

        .nav-link-btn:hover {
          color: #a24b33;
        }

        .nav-link-btn::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 50%;
          background-color: #a24b33;
          transition: all 0.25s ease;
          transform: translateX(-50%);
        }

        .nav-link-btn:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          flex: 0 0 auto;
          gap: 10px;
        }

        .nav-auth-text-btn {
          background: none;
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 13.5px;
          font-weight: 600;
          color: #66554b;
          padding: 6px 10px;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-auth-text-btn:hover {
          background-color: #ede4d7;
          color: #1f1916;
        }

        .nav-map-btn {
          background-color: #1f1916;
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 2px 8px rgba(31, 25, 22, 0.18);
          transition: all 0.2s ease;
          letter-spacing: -0.2px;
        }

        .nav-map-btn:hover {
          background-color: #3b2c25;
          transform: translateY(-1px);
        }

        .user-nav-info {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .user-email-tag {
          font-size: 13px;
          font-weight: 600;
          color: #3b2c25;
        }

        .logout-btn {
          background: none;
          border: 1px solid rgba(197, 168, 128, 0.5);
          color: #66554b;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 5px 10px;
          border-radius: 14px;
          font-size: 12px;
          cursor: pointer;
        }

        .logout-btn:hover {
          background: #ede4d7;
          color: #1f1916;
        }

        .mobile-shortcuts, .nav-menu-toggle { display: none; }

        .home-page [id] { scroll-margin-top: 174px !important; }

        @media (max-width: 1280px) {
          .nav-links {
            gap: 12px;
          }
          .nav-link-btn {
            font-size: 12.5px;
          }
        }

        @media (max-width: 860px) {
          .nav-links { display: none; }
          .nav-links-row { display: none; }
          .navbar-content {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            grid-template-areas:
              'logo'
              'brand';
            gap: 4px 8px;
            height: auto;
            min-height: 0;
            padding-top: 6px;
            padding-bottom: 8px;
          }
          .nav-logo { grid-area: logo; }
          .logo-img { width: 34px; height: 34px; }
          .nav-brand-copy {
            position: static;
            grid-area: brand;
            justify-self: center;
            max-width: 100%;
            transform: none;
            font-size: clamp(19px, 5.8vw, 50px);
          }
          .nav-actions {
            display: none;
          }
          .mobile-shortcuts {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 6px;
            padding-top: 8px;
            padding-bottom: 8px;
          }
          .mobile-shortcuts a {
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            line-height: 1.2;
            min-height: 44px;
            min-width: 0;
            padding: 6px 3px;
            border: 1px solid #e4d9cb;
            border-radius: 8px;
            background: #fffaf4;
            color: #3b2c25;
            font-family: inherit;
            font-size: clamp(11px, 3vw, 13px);
            font-weight: 600;
            letter-spacing: -0.5px;
            cursor: pointer;
          }
          .mobile-shortcuts a:hover,
          .mobile-shortcuts a:focus-visible {
            background: #efe2d3;
            border-color: #a24b33;
          }
          .home-page [id] { scroll-margin-top: 70px !important; }

          .nav-compact .navbar-content {
            display: flex;
            height: 53px;
            padding-top: 0;
            padding-bottom: 0;
          }
          .nav-compact .nav-brand-copy { display: none; }
          .nav-compact .nav-menu-toggle {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            min-height: 44px;
            padding: 0 4px 0 14px;
            border: 0;
            background: none;
            color: #3b2c25;
            font-family: inherit;
            font-size: 15px;
            font-weight: 700;
            cursor: pointer;
          }
          .nav-compact:not(.nav-menu-open) .mobile-shortcuts { display: none; }
          .nav-compact .mobile-shortcuts { padding-top: 0; }
        }


        @media (max-width: 360px) {
          .nav-brand-copy { font-size: clamp(17px, 5.6vw, 20px); }

          .navbar-content {
            grid-template-columns: minmax(0, 1fr);
          }
          .logo-img { width: 30px; height: 30px; }
        }
      `}</style>
    </nav>
  );
}
