import React, { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <div className="header-inner">
        <a href="#top" className="logo">
          <div className="logo-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 2C10 2 3 6 3 12C3 16 6 18.5 10 19C14 18.5 17 16 17 12C17 6 10 2 10 2Z" fill="white" fillOpacity="0.9"/>
              <path d="M10 3.5L10 19" stroke="rgba(255,255,255,0.5)" strokeWidth="1" strokeLinecap="round"/>
              <path d="M10 9C7.5 7.5 5 8 5 8" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" strokeLinecap="round"/>
              <path d="M10 13C12.5 11.5 15 12 15 12" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="logo-text">Mint <span>&</span> Clean</div>
        </a>
        <nav className="header-nav">
          <a href="#calculator" onClick={e => { e.preventDefault(); scrollTo('calculator'); }}>Цены</a>
          <a href="#gallery" onClick={e => { e.preventDefault(); scrollTo('gallery'); }}>Работы</a>
          <a href="#faq" onClick={e => { e.preventDefault(); scrollTo('faq'); }}>FAQ</a>
          <a href="#contacts" className="header-cta" onClick={e => { e.preventDefault(); scrollTo('contacts'); }}>
            Оставить заявку
          </a>
        </nav>
      </div>
    </header>
  );
}
