"use client";

import { useState } from "react";
import Lightbox from "@/components/Lightbox";

// Mřížka fotek po kategoriích; v prohlížeči se listuje přes všechny.
export default function Gallery({ groups }) {
  const all = groups.flatMap((g) => g.photos);
  const [index, setIndex] = useState(null);
  let counter = 0;

  return (
    <>
      {groups.map((group) => (
        <section key={group.id} id={group.id} className="gallery-group">
          {group.title && <h2>{group.title}</h2>}
          <div className="gallery-grid">
            {group.photos.map((p) => {
              const i = counter++;
              return (
                <button
                  key={p.slug}
                  type="button"
                  className="gallery-item zoom"
                  onClick={() => setIndex(i)}
                  aria-label={`Zvětšit fotku: ${p.alt}`}
                >
                  <img
                    src={`/fotky/${p.slug}-640.webp`}
                    width={p.sw}
                    height={p.sh}
                    alt={p.alt}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {index !== null && (
        <Lightbox photos={all} index={index} onChange={setIndex} onClose={() => setIndex(null)} />
      )}
    </>
  );
}
