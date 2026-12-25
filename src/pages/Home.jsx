import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Story from '../components/Story';
import HanokSpace from '../components/HanokSpace';
import BrandPhilosophy from '../components/BrandPhilosophy';
import Philosophy from '../components/Philosophy';
import Menu from '../components/Menu';
import Trust from '../components/Trust';
import Benefits from '../components/Benefits';
import Social from '../components/Social';
import WhySannae from '../components/WhySannae';
import Faq from '../components/Faq';
import Reservation from '../components/Reservation';
import MobileContactBar from '../components/MobileContactBar';
import AuthModal from '../components/AuthModal';
import Navbar from '../components/Navbar';
export default function Home() {
  const [authOpen, setAuthOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('login') === 'true') {
      setAuthOpen(true);
      // Clean query parameter from URL to prevent re-opening on page refresh
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [location]);

  return (
    <div className="home-page">
      <Navbar onOpenAuth={() => setAuthOpen(true)} />
      
      <main>
        <Hero />
        <Benefits />
        <Menu />
        <Trust part="proof" />
        <Social />
        <WhySannae />
        <Philosophy />
        <Story />
        <HanokSpace />
        <BrandPhilosophy />
        <Trust part="credentials" />
        <Faq />
        <Reservation />
      </main>

      <MobileContactBar />

      {/* Authentication Popup */}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
