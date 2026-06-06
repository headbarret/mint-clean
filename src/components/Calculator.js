import React, { useState } from 'react';

const PRICES = {
  supportive: { 1: 2500, 2: 4000, 3: 5500, '4+': 7000 },
  general:    { 1: 4500, 2: 7000, 3: 9500, '4+': 12000 },
  renovation: { 1: 6000, 2: 9000, 3: 12500, '4+': 16000 },
};

const TIMES = {
  supportive: '1–2 часа',
  general:    '2–4 часа',
  renovation: '3–6 часов',
};

const ROOMS = [1, 2, 3, '4+'];
const TYPES = [
  { key: 'supportive', label: 'Поддерживающая' },
  { key: 'general',    label: 'Генеральная' },
  { key: 'renovation', label: 'После ремонта' },
];

const INFO_CARDS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 8C4 8 4 4 8 4H16C20 4 20 8 20 8V20H4V8Z" stroke="#1A3B2B" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M9 12H15M9 16H13" stroke="#1A3B2B" strokeWidth="1.6" strokeLinecap="round"/>
        <circle cx="17" cy="9" r="3" fill="#5A8F4C"/>
        <path d="M15.5 9L16.5 10L18.5 8" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Профессиональная химия Karcher',
    text: 'Используем сертифицированные средства, безопасные для детей и домашних животных.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L21 6V13C21 18 16.5 21.5 12 22C7.5 21.5 3 18 3 13V6L12 2Z" stroke="#1A3B2B" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M9 12L11.5 14.5L15.5 10" stroke="#1A3B2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Застрахованная ответственность',
    text: 'Полис на 1 000 000 ₽. Если что-то повредили — компенсируем или чиним за свой счёт.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#1A3B2B" strokeWidth="1.6"/>
        <path d="M8 12L11 15L16 9" stroke="#1A3B2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Гарантия результата',
    text: 'Если остались замечания — приедем и бесплатно всё исправим в течение 24 часов.',
  },
];

export default function Calculator() {
  const [rooms, setRooms] = useState(1);
  const [type, setType] = useState('supportive');

  const price = PRICES[type][rooms];
  const time = TIMES[type];

  const formatPrice = (p) => p.toLocaleString('ru-RU') + ' ₽';

  return (
    <section className="section calculator-section" id="calculator">
      <div className="section-inner">
        <div className="fade-in">
          <div className="section-tag">Калькулятор</div>
          <h2 className="section-title">Рассчитайте стоимость уборки</h2>
          <p className="section-sub" style={{ marginBottom: 36 }}>
            Выберите тип и площадь — получите мгновенную цену. Финальная стоимость уточняется при звонке.
          </p>

          <div className="calc-box">
            <div className="calc-label">Количество комнат</div>
            <div className="calc-buttons">
              {ROOMS.map((r) => (
                <button
                  key={r}
                  className={`calc-btn${rooms === r ? ' active' : ''}`}
                  onClick={() => setRooms(r)}
                >
                  {r === '4+' ? '4+ комнаты' : r === 1 ? '1 комната' : `${r} комнаты`}
                </button>
              ))}
            </div>

            <div className="calc-label">Тип уборки</div>
            <div className="calc-buttons">
              {TYPES.map(({ key, label }) => (
                <button
                  key={key}
                  className={`calc-btn${type === key ? ' active' : ''}`}
                  onClick={() => setType(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="calc-divider" />

            <div className="calc-result">
              <div className="calc-result-price">
                <div className="calc-result-from">Стоимость</div>
                <div className="calc-result-number">от {formatPrice(price)}</div>
              </div>
              <div className="calc-result-time">
                <div className="calc-result-time-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="8" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5"/>
                    <path d="M10 6V10L13 12.5" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="calc-result-time-text">{time}</div>
              </div>
            </div>

            <div className="calc-note">
              Итоговая цена уточняется при бесплатном звонке — зависит от реального состояния помещения
            </div>
          </div>
        </div>

        <div className="calc-info fade-in fade-in-delay-1">
          {INFO_CARDS.map((c) => (
            <div className="calc-info-card" key={c.title}>
              <div className="calc-info-icon">{c.icon}</div>
              <div className="calc-info-text">
                <h4>{c.title}</h4>
                <p>{c.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
