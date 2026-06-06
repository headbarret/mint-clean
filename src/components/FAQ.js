import React, { useState } from 'react';

const QUESTIONS = [
  {
    q: 'Кто приезжает на уборку?',
    a: 'Профессиональные клинеры с опытом от 2 лет, прошедшие медицинский осмотр и внутреннее обучение. Все в фирменной форме, со своими расходниками. Перед выездом вы получаете имя и фото сотрудника.',
  },
  {
    q: 'Что нужно подготовить к нашему приезду?',
    a: 'Ничего. Мы привозим всё: профессиональную химию Karcher, салфетки из микроволокна, перчатки, бахилы, пылесосы. Единственное — уберите, пожалуйста, хрупкие ценности и личные документы в недоступное место.',
  },
  {
    q: 'Вы отвечаете за повреждённые вещи?',
    a: 'Да. У нас застрахована профессиональная ответственность на 1 000 000 ₽. Если что-то повредили — компенсируем или починим за свой счёт. Никаких споров и нервотрёпки.',
  },
  {
    q: 'Как быстро вы можете приехать?',
    a: 'Сегодня-завтра при стандартной загрузке. В день звонка — если освободился слот у другого клиента. Срочная уборка за 3 часа — с доп. коэффициентом ×1.5. Звоните, согласуем.',
  },
  {
    q: 'Можно ли заказать уборку на постоянной основе?',
    a: 'Да, работаем по абонементу — 4 уборки в месяц с фиксированной ценой и скидкой 15%. График полностью подстраиваем под вас. Постоянный клинер — один и тот же человек.',
  },
];

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
    <path d="M3 7L6 10L11 4" stroke="#1A3B2B" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function FAQ() {
  const [open, setOpen] = useState(null);
  const toggle = (i) => setOpen(open === i ? null : i);

  return (
    <section className="section faq-section" id="faq">
      <div className="section-inner">
        <div className="fade-in">
          <div className="section-tag">FAQ</div>
          <h2 className="section-title">У нас часто спрашивают</h2>
          <p className="section-sub" style={{ marginBottom: 36 }}>
            Собрали самые важные вопросы. Если не нашли ответ — напишите нам в Telegram.
          </p>

          <div className="faq-list">
            {QUESTIONS.map((item, i) => (
              <div className="faq-item" key={i}>
                <button
                  className="faq-question"
                  onClick={() => toggle(i)}
                  aria-expanded={open === i}
                >
                  <span>{item.q}</span>
                  <div className={`faq-toggle${open === i ? ' open' : ''}`}>+</div>
                </button>
                <div className={`faq-answer-wrap${open === i ? ' open' : ''}`}>
                  <div className="faq-answer">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="faq-cta-box fade-in fade-in-delay-2">
          <div className="faq-cta-icon">
            <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
              <circle cx="22" cy="22" r="20" fill="#D8E8D8"/>
              <path d="M14 22L19.5 27.5L30 17" stroke="#1A3B2B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="faq-cta-title">
            Есть особые пожелания?<br />Обсудим всё до уборки
          </div>
          <p className="faq-cta-text">
            Нестандартные задачи, домашние животные, детская комната с гипоаллергенной химией, хрупкий антиквариат — расскажите, и мы подберём подход индивидуально.
          </p>
          <div className="faq-cta-features">
            {[
              'Бесплатная консультация по телефону',
              'Осмотр объекта — бесплатно',
              'Без предоплаты до выполнения работ',
              'Чек-лист принятых работ после уборки',
            ].map((text) => (
              <div className="faq-cta-feature" key={text}>
                <div className="faq-cta-feature-icon"><CheckIcon /></div>
                <span>{text}</span>
              </div>
            ))}
          </div>
          <a
            href="#contacts"
            className="btn-primary"
            style={{ alignSelf: 'flex-start' }}
            onClick={(e) => { e.preventDefault(); document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' }); }}
          >
            Оставить заявку
          </a>
        </div>
      </div>
    </section>
  );
}
