import { photo } from "@/lib/photos";

// Fotka z public/fotky ve dvou velikostech (640 a 1600 px, WebP).
export default function Photo({ slug, sizes = "(max-width: 700px) 100vw, 50vw", priority = false, className, alt }) {
  const p = photo(slug);
  return (
    <img
      className={className}
      src={`/fotky/${p.slug}-1600.webp`}
      srcSet={`/fotky/${p.slug}-640.webp ${p.sw}w, /fotky/${p.slug}-1600.webp ${p.w}w`}
      sizes={sizes}
      width={p.w}
      height={p.h}
      alt={alt ?? p.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
