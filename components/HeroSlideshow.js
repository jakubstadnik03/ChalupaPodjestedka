"use client";

import { useEffect, useState } from "react";

const INTERVAL = 5500;

// Prolínání nejlepších fotek na pozadí úvodní sekce.
export default function HeroSlideshow({ photos }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(1); // kolik fotek už je v DOM (ostatní se načítají postupně)
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % photos.length), INTERVAL);
    return () => clearInterval(id);
  }, [paused, photos.length, active]);

  // Další fotku připravit předem, aby prolnutí nezačínalo prázdným snímkem.
  useEffect(() => {
    setLoaded((n) => Math.max(n, Math.min(photos.length, active + 2)));
  }, [active, photos.length]);

  return (
    <>
      <div className="hero-slides" aria-hidden="true">
        {photos.slice(0, loaded).map((p, i) => (
          <img
            key={p.slug}
            className={i === active ? "hero-slide is-active" : "hero-slide"}
            src={`/fotky/${p.slug}-1600.webp`}
            srcSet={`/fotky/${p.slug}-640.webp ${p.sw}w, /fotky/${p.slug}-1600.webp ${p.w}w`}
            sizes="100vw"
            width={p.w}
            height={p.h}
            alt=""
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : undefined}
          />
        ))}
      </div>
      <div className="hero-dots">
        {photos.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className={i === active ? "hero-dot is-active" : "hero-dot"}
            aria-label={`Fotka ${i + 1} z ${photos.length}: ${p.alt}`}
            aria-current={i === active ? "true" : undefined}
            onClick={() => {
              setLoaded((n) => Math.max(n, i + 1));
              setActive(i);
            }}
          />
        ))}
        <button
          type="button"
          className="hero-pause"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Spustit střídání fotek" : "Zastavit střídání fotek"}
        >
          {paused ? "▶" : "❚❚"}
        </button>
      </div>
    </>
  );
}
