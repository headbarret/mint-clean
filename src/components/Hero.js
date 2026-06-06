import React, { useEffect, useState } from 'react';

const Leaf = ({ className }) => (
  <svg className={`hero-leaf ${className}`} viewBox="0 0 60 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M30 5C30 5 5 20 5 42C5 58 16 66 30 68C44 66 55 58 55 42C55 20 30 5 30 5Z" fill="#3d7a42"/>
    <path d="M30 10L30 68" stroke="#1a3b2b" strokeWidth="2" strokeLinecap="round"/>
    <path d="M30 26C22 21 12 24 12 24" stroke="#1a3b2b" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M30 40C38 35 48 38 48 38" stroke="#1a3b2b" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M30 52C23 48 16 50 16 50" stroke="#1a3b2b" strokeWidth="1" strokeLinecap="round"/>
  </svg>
);

export default function Hero() {
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const img = new window.Image();
    img.src = process.env.PUBLIC_URL + '/images/hero-bg.jpg';
    img.onload = () => setImgLoaded(true);
  }, []);

  const scrollToCalc = () => {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="top">
      {imgLoaded ? (
        <div className="hero-bg" style={{ backgroundImage: `url(${process.env.PUBLIC_URL}/images/hero-bg.jpg)` }} />
      ) : (
        <div className="hero-bg-placeholder" />
      )}

      {/* Листья по краям hero */}
      <Leaf className="hl-1" />
      <Leaf className="hl-2" />
      <Leaf className="hl-3" />
      <Leaf className="hl-4" />
      <Leaf className="hl-5" />
      <Leaf className="hl-6" />

      <div className="hero-content">
        <div className="hero-left fade-in">
          <div className="hero-badge">
            <div className="hero-badge-dot" />
            Приём заявок — круглосуточно
          </div>
          <h1 className="hero-title">
            Чистота,{' '}
            <em>в которую не хочется наступать.</em>{' '}
            Потому что она везде
          </h1>
          <p className="hero-sub">
            Премиум-уборка квартир и домов с гарантией сохранности каждой вещи. Профессиональные клинеры, экологичная химия, застрахованная ответственность.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={scrollToCalc}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1L15 8L8 15M15 8H1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Рассчитать уборку
            </button>
            <div className="hero-trust">
              <span className="hero-trust-stars">★★★★★</span>
              <span>4.98 из 5 по отзывам</span>
            </div>
          </div>
        </div>

        <div className="hero-right fade-in fade-in-delay-2">
          <div className="hero-cards">
            <div className="hero-card">
              <div className="hero-card-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M4 24V12L14 4L24 12V24H17V17H11V24H4Z" stroke="#1A3B2B" strokeWidth="1.8" strokeLinejoin="round"/></svg>
              </div>
              <div className="hero-card-num">2 400+</div>
              <div className="hero-card-label">убранных квартир</div>
            </div>
            <div className="hero-card">
              <div className="hero-card-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 3L17.5 10.5L26 11.5L20 17.5L21.5 26L14 22L6.5 26L8 17.5L2 11.5L10.5 10.5L14 3Z" stroke="#1A3B2B" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/></svg>
              </div>
              <div className="hero-card-num">98%</div>
              <div className="hero-card-label">клиентов возвращаются</div>
            </div>
            <div className="hero-card">
              <div className="hero-card-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 3L24 7V15C24 20.5 19.5 25 14 26C8.5 25 4 20.5 4 15V7L14 3Z" stroke="#1A3B2B" strokeWidth="1.8" strokeLinejoin="round"/><path d="M10 14L13 17L18 11" stroke="#1A3B2B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div className="hero-card-num">1 млн ₽</div>
              <div className="hero-card-label">страховка ответственности</div>
            </div>
            <div className="hero-card">
              <div className="hero-card-icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" stroke="#1A3B2B" strokeWidth="1.8"/><path d="M14 8V14L18 17" stroke="#1A3B2B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <div className="hero-card-num">3 часа</div>
              <div className="hero-card-label">срочный выезд</div>
            </div>
          </div>
          <div className="hero-review">
            <div className="hero-review-avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="#1A3B2B" strokeWidth="1.6"/><path d="M4 20C4 16.686 7.582 14 12 14C16.418 14 20 16.686 20 20" stroke="#1A3B2B" strokeWidth="1.6" strokeLinecap="round"/></svg>
            </div>
            <div>
              <div className="hero-review-text">
                «После ремонта думала, что этот запах не выйдет никогда. Приехали через день — теперь дышу полной грудью. Спасибо за аккуратность с новой мебелью!»
              </div>
              <div className="hero-review-author">Елена К., Москва</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
