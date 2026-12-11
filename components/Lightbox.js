"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Prohlížeč fotek přes celou obrazovku. Vykresluje se přímo do <body>,
// aby ho neomezovaly animované bloky stránky.
// Ovládání: šipky na klávesnici, tlačítka, kolečko myši, tažení prstem, Esc.
export default function Lightbox({ photos, index, onChange, onClose }) {
  const [direction, setDirection] = useState(0);
  const touch = useRef(null);
  const wheelLock = useRef(0);
  const stripRef = useRef(null);
  const current = photos[index];
  const many = photos.length > 1;

  const step = useCallback(
    (delta) => {
      if (photos.length < 2) return;
      setDirection(delta);
      onChange((index + delta + photos.length) % photos.length);
    },
    [index, photos.length, onChange]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, step]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  // Aktivní náhled v pásu dole držet uprostřed.
  useEffect(() => {
    const strip = stripRef.current;
    const active = strip?.querySelector('[aria-current="true"]');
    if (!strip || !active) return;
    strip.scrollTo({
      left: active.offsetLeft - strip.clientWidth / 2 + active.clientWidth / 2,
      behavior: "smooth",
    });
  }, [index]);

  // Přednačíst sousední fotky, ať je přechod plynulý.
  useEffect(() => {
    if (photos.length < 2) return;
    for (const delta of [1, -1]) {
      const p = photos[(index + delta + photos.length) % photos.length];
      const img = new Image();
      img.src = `/fotky/${p.slug}-1600.webp`;
    }
  }, [index, photos]);

  const onWheel = (e) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 20) return;
    const now = Date.now();
    if (now - wheelLock.current < 350) return;
    wheelLock.current = now;
    step(delta > 0 ? 1 : -1);
  };

  const onTouchStart = (e) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  const stop = (e) => e.stopPropagation();
  const slideClass = direction > 0 ? "slide-next" : direction < 0 ? "slide-prev" : "slide-in";

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onClick={onClose}
      onWheel={onWheel}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button type="button" className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Zavřít">
        ×
      </button>
      {many && (
        <button
          type="button"
          className="lightbox-btn lightbox-prev"
          onClick={(e) => {
            stop(e);
            step(-1);
          }}
          aria-label="Předchozí fotka"
        >
          ‹
        </button>
      )}
      <figure className="lightbox-figure" onClick={stop}>
        <img
          key={current.slug}
          className={slideClass}
          src={`/fotky/${current.slug}-1600.webp`}
          width={current.w}
          height={current.h}
          alt={current.alt}
          draggable={false}
        />
        <figcaption>
          {current.alt}
          {many && ` · ${index + 1} / ${photos.length}`}
        </figcaption>
      </figure>
      {many && (
        <button
          type="button"
          className="lightbox-btn lightbox-next"
          onClick={(e) => {
            stop(e);
            step(1);
          }}
          aria-label="Další fotka"
        >
          ›
        </button>
      )}
      {many && (
        <div className="lightbox-strip" ref={stripRef} onClick={stop} onWheel={stop}>
          {photos.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-current={i === index ? "true" : undefined}
              aria-label={p.alt}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                onChange(i);
              }}
            >
              <img src={`/fotky/${p.slug}-640.webp`} width={p.sw} height={p.sh} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>,
    document.body
  );
}
