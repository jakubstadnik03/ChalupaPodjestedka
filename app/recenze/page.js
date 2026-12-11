import PageIntro from "@/components/PageIntro";
import Cta from "@/components/Cta";
import { reviews, site } from "@/lib/site";

export const metadata = {
  title: "Recenze a hodnocení hostů",
  description:
    "Recenze hostů chalupy Podještědka. Průměrné hodnocení 5,0 na e-chalupy.cz – čistota, vybavení, komunikace, poloha i celkový dojem.",
  alternates: { canonical: "/recenze" },
};

export default function RecenzePage() {
  return (
    <>
      <PageIntro
        title="Recenze hostů"
        lead={
          <>
            <span className="stars" aria-hidden="true">★★★★★</span> Hodnocení {site.rating.value} na{" "}
            <a href={`${site.listingUrl}#recenze`} target="_blank" rel="noopener">e-chalupy.cz</a>
          </>
        }
      />
      <section className="section section-tight">
        <div className="container">
          <div className="reviews">
            {reviews.map((r) => (
              <figure key={r.name + r.stay + r.text.length} className="review">
                <div className="stars" aria-hidden="true">★★★★★</div>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  {r.name} {r.group}, {r.stay}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
