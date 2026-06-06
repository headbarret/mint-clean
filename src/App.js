import React, { useEffect } from 'react';
import './styles.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import FAQ from './components/FAQ';
import Contacts from './components/Contacts';

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Hero />
        <Calculator />
        <BeforeAfterSlider />
        <FAQ />
        <Contacts />
      </main>
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">Mint <span>&</span> Clean</div>
          <div className="footer-copy">© 2026 Mint & Clean. Премиум-клининг. Все права защищены.</div>
        </div>
      </footer>
    </div>
  );
}

export default App;
