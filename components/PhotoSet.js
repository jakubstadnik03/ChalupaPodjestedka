"use client";

import { useState } from "react";
import Lightbox from "@/components/Lightbox";

// Náhledy fotek, které jdou rozkliknout. `photos` jsou všechny fotky, mezi
// kterými se v prohlížeči listuje; jako náhledy se ukáže prvních `show`.
export default function PhotoSet({ photos, show = photos.length, className, sizes = "(max-width: 700px) 100vw, 50vw", priority = false }) {
  const [index, setIndex] = useState(null);
  const more = photos.length - show;

  return (
    <>
      <div className={className}>
        {photos.slice(0, show).map((p, i) => (
          <button
            key={p.slug}
            type="button"
            className="zoom"
            onClick={() => setIndex(i)}
            aria-label={`Zvětšit fotku: ${p.alt}`}
          >
            <img
              src={`/fotky/${p.slug}-1600.webp`}
              srcSet={`/fotky/${p.slug}-640.webp ${p.sw}w, /fotky/${p.slug}-1600.webp ${p.w}w`}
              sizes={sizes}
              width={p.w}
              height={p.h}
              alt={p.alt}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
            />
            {more > 0 && i === show - 1 && <span className="zoom-more">+{more} fotek</span>}
          </button>
        ))}
      </div>
      {index !== null && (
        <Lightbox photos={photos} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
      )}
    </>
  );
}
