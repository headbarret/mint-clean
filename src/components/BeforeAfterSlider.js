import React, { useRef, useState, useCallback, useEffect } from 'react';

const SLIDES = [
  {
    id: 'kitchen',
    label: 'Кухонная вытяжка и плита',
    before: '/images/slider1-before.jpg',
    after: '/images/slider1-after.jpg',
    beforeAlt: 'Жирный налёт на вытяжке — до уборки',
    afterAlt: 'Блестящий металл вытяжки — после уборки',
    emoji: '🍳',
    description: 'Жирный налёт → блестящий металл',
  },
  {
    id: 'sofa',
    label: 'Кожаный диван',
    before: '/images/slider2-before.jpg',
    after: '/images/slider2-after.jpg',
    beforeAlt: 'Засаленный диван до чистки',
    afterAlt: 'Чистый диван с матовым блеском после чистки',
    emoji: '🛋️',
    description: 'Засаленный, тусклый → чистый матовый блеск',
  },
  {
    id: 'shower',
    label: 'Душевая кабина',
    before: '/images/slider3-before.jpg',
    after: '/images/slider3-after.jpg',
    beforeAlt: 'Известковый налёт на душевой кабине до чистки',
    afterAlt: 'Прозрачное стекло душевой кабины после чистки',
    emoji: '🚿',
    description: 'Известковый налёт → прозрачное стекло',
  },
];

function SingleSlider({ slide }) {
  const [position, setPosition] = useState(50);
  const [beforeLoaded, setBeforeLoaded] = useState(false);
  const [afterLoaded, setAfterLoaded] = useState(false);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const calcPos = useCallback((clientX) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    return Math.round((x / rect.width) * 100);
  }, []);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!draggingRef.current) return;
      setPosition(calcPos(e.clientX));
    };
    const onMouseUp = () => { draggingRef.current = false; };
    const onTouchMove = (e) => {
      if (!draggingRef.current) return;
      setPosition(calcPos(e.touches[0].clientX));
    };
    const onTouchEnd = () => { draggingRef.current = false; };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [calcPos]);

  useEffect(() => {
    const img1 = new window.Image();
    img1.src = process.env.PUBLIC_URL + slide.before;
    img1.onload = () => setBeforeLoaded(true);

    const img2 = new window.Image();
    img2.src = process.env.PUBLIC_URL + slide.after;
    img2.onload = () => setAfterLoaded(true);
  }, [slide]);

  const hasImages = beforeLoaded && afterLoaded;

  return (
    <div>
      <div
        className="slider-card"
        ref={containerRef}
        onMouseDown={(e) => {
          e.preventDefault();
          draggingRef.current = true;
          setPosition(calcPos(e.clientX));
        }}
        onTouchStart={(e) => {
          draggingRef.current = true;
          setPosition(calcPos(e.touches[0].clientX));
        }}
      >
        <div className="slider-card-inner">
          {/* BEFORE — нижний слой (z-index 1), виден там где After обрезан */}
          <div
            className="slider-img slider-before"
            style={hasImages
              ? { backgroundImage: `url(${process.env.PUBLIC_URL + slide.before})` }
              : { background: 'linear-gradient(135deg, #b0a090 0%, #8c7060 100%)' }
            }
          />

          {/* AFTER — верхний слой (z-index 2), обрезается справа ползунком */}
          <div
            className="slider-img slider-after"
            style={{
              ...(hasImages
                ? { backgroundImage: `url(${process.env.PUBLIC_URL + slide.after})` }
                : { background: 'linear-gradient(135deg, #d8e8d8 0%, #a8c8a8 100%)' }),
              clipPath: `inset(0 ${100 - position}% 0 0)`,
            }}
          />

          {/* Placeholder when no images */}
          {!hasImages && (
            <div className="slider-placeholder">
              <span style={{ opacity: 0.35, fontSize: '3rem' }}>{slide.emoji}</span>
              <span>
                Добавьте фото:<br />
                {slide.before.replace('/images/', '')} и {slide.after.replace('/images/', '')}
              </span>
            </div>
          )}

          {/* Handle */}
          <div className="slider-handle" style={{ left: `${position}%` }}>
            <div className="slider-handle-circle">
              ◀▶
            </div>
          </div>

          {/* Badges */}
          <div className="slider-badge badge-before">До</div>
          <div className="slider-badge badge-after">После</div>
        </div>
      </div>
      <div className="slider-label">{slide.emoji} {slide.label}</div>
      <div style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--graphite)', opacity: 0.55, marginTop: 4 }}>
        {slide.description}
      </div>
    </div>
  );
}

export default function BeforeAfterSlider() {
  return (
    <section className="section slider-section" id="gallery">
      <div className="section-inner">
        <div className="fade-in" style={{ textAlign: 'center', marginBottom: 8 }}>
          <div className="section-tag">До и после</div>
          <h2 className="section-title" style={{ textAlign: 'center' }}>Результат говорит сам за себя</h2>
          <p className="section-sub" style={{ textAlign: 'center', margin: '0 auto' }}>
            Перемещайте ползунок, чтобы сравнить. Всё это реальные объекты наших клиентов.
          </p>
        </div>

        <div className="sliders-grid">
          {SLIDES.map((slide, i) => (
            <div className={`fade-in fade-in-delay-${i + 1}`} key={slide.id}>
              <SingleSlider slide={slide} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
