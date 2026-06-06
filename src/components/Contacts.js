import React, { useState } from 'react';

const TelegramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M14.5 2L1 7L5.5 9M14.5 2L9 14L5.5 9M14.5 2L5.5 9" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round"/>
  </svg>
);

const WhatsAppIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3"/>
    <path d="M5 6.5C5 6.5 5 10.5 10 11L10.5 9.5L8.5 8.5L8 9.5C8 9.5 6.5 8.5 6.5 7L7.5 6.5L6.5 4.5L5 5V6.5Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="2" y="2" width="12" height="12" rx="3.5" stroke="currentColor" strokeWidth="1.4"/>
    <circle cx="8" cy="8" r="2.8" stroke="currentColor" strokeWidth="1.4"/>
    <circle cx="11.5" cy="4.5" r="0.8" fill="currentColor"/>
  </svg>
);

const GiftIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <rect x="2" y="7" width="14" height="10" rx="1.5" stroke="#1A3B2B" strokeWidth="1.4"/>
    <rect x="2" y="4" width="14" height="4" rx="1.5" stroke="#1A3B2B" strokeWidth="1.4"/>
    <path d="M9 4V17" stroke="#1A3B2B" strokeWidth="1.4"/>
    <path d="M9 4C9 4 7 4 6 3C5 2 5.5 0.5 7 1C8 1.3 9 4 9 4Z" stroke="#1A3B2B" strokeWidth="1.2" strokeLinecap="round"/>
    <path d="M9 4C9 4 11 4 12 3C13 2 12.5 0.5 11 1C10 1.3 9 4 9 4Z" stroke="#1A3B2B" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);

const SuccessIcon = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="22" cy="22" r="20" fill="#D8E8D8"/>
    <path d="M14 22L19.5 27.5L30 17" stroke="#1A3B2B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function Contacts() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) setSubmitted(true);
  };

  return (
    <section className="section contacts-section" id="contacts">
      <div className="section-inner">
        <div className="fade-in">
          <div className="section-tag">Контакты</div>
          <h2 className="section-title">Оставьте заявку — перезвоним за 5 минут</h2>
          <p className="section-sub">
            Работаем с 8:00 до 22:00 без выходных. Срочный выезд — в любое время.
          </p>
        </div>

        <div className="contacts-grid">
          {/* Form */}
          <div className="contacts-form fade-in fade-in-delay-1">
            <h3>Оставить заявку</h3>
            <p className="contacts-form-sub">
              Заполните форму — и мы перезвоним, чтобы уточнить детали и подтвердить время.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit}>
                <div className="form-field">
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <input
                    type="tel"
                    placeholder="+7 (___) ___-__-__"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-gift">
                  <div className="form-gift-icon"><GiftIcon /></div>
                  <div className="form-gift-text">
                    <strong>В подарок</strong> — чек-лист «10 мест, которые забывают мыть даже профессионалы» после оставления заявки
                  </div>
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Жду звонка
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M9 4L13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              </form>
            ) : (
              <div style={{
                background: 'rgba(90,143,76,0.08)',
                border: '1px solid rgba(90,143,76,0.25)',
                borderRadius: 'var(--radius)',
                padding: '28px 24px',
                textAlign: 'center',
              }}>
                <div style={{ marginBottom: 14 }}><SuccessIcon /></div>
                <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.1rem', color: 'var(--forest)', marginBottom: 8 }}>
                  Заявка принята!
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--graphite)', opacity: 0.7, lineHeight: 1.6 }}>
                  Перезвоним вам в течение 5 минут.<br />
                  Чек-лист придёт в SMS после разговора.
                </div>
              </div>
            )}
          </div>

          {/* Right column */}
          <div className="contacts-right fade-in fade-in-delay-2">
            <div className="contact-block">
              <h4>Телефон</h4>
              <a href="tel:+79991234567" className="contact-phone">
                +7 (999) 123-45-67
              </a>
            </div>

            <div className="contact-block">
              <h4>Мессенджеры</h4>
              <div className="contact-socials">
                <a href="https://t.me/mintandclean" target="_blank" rel="noreferrer" className="contact-social">
                  <TelegramIcon /> Telegram
                </a>
                <a href="https://wa.me/79991234567" target="_blank" rel="noreferrer" className="contact-social">
                  <WhatsAppIcon /> WhatsApp
                </a>
                <a href="https://instagram.com/mintandclean" target="_blank" rel="noreferrer" className="contact-social">
                  <InstagramIcon /> Instagram
                </a>
              </div>
            </div>

            <div className="partners-block">
              <h4>Используем профессиональные средства</h4>
              <div className="partners-list">
                <div className="partner-chip">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4.5" fill="#f5c300"/></svg>
                  Kärcher
                </div>
                <div className="partner-chip">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4.5" fill="#5a8f4c"/></svg>
                  Method
                </div>
                <div className="partner-chip">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4.5" fill="#3d7a42"/></svg>
                  Ecover
                </div>
              </div>
              <div style={{ marginTop: 14, fontSize: '0.82rem', color: 'var(--forest)', opacity: 0.6, lineHeight: 1.55 }}>
                Все средства — экологически сертифицированные, безопасны для детей и животных
              </div>
            </div>

            <div className="contact-block" style={{ background: 'var(--forest)' }}>
              <h4 style={{ color: 'rgba(255,255,255,0.55)' }}>Режим работы</h4>
              <div style={{ color: '#fff', fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: '1.1rem' }}>
                08:00 — 22:00, без выходных
              </div>
              <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.84rem', marginTop: 8 }}>
                Срочный выезд — в любое время, с доп. коэффициентом
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
