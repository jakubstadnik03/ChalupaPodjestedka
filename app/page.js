import Link from "next/link";
import PhotoSet from "@/components/PhotoSet";
import HeroSlideshow from "@/components/HeroSlideshow";
import { photo, photos } from "@/lib/photos";
import Cta from "@/components/Cta";
import { highlights, reviews, site } from "@/lib/site";

const heroPhotos = [
  "chalupa-podjestedka-rozstani",
  "chalupa-pred-domem",
  "stodola-posezeni",
  "spolecenska-mistnost",
  "sauna-drevena-vana",
  "pec-kachlova-kamna",
  "chalupa-v-zime",
].map(photo);

const inCategory = (first, cat) => [photo(first), ...photos.filter((p) => p.cat === cat && p.slug !== first)];

export default function HomePage() {
  return (
    <>
      <div className="hero-screen">
        <section className="hero">
          <HeroSlideshow photos={heroPhotos} />
          <div className="hero-overlay" />
          <div className="container hero-text">
            <p className="eyebrow">Rozstání · Světlá pod Ještědem · Podještědí</p>
            <h1>Chalupa Podještědka</h1>
            <p className="hero-lead">
              Roubená chalupa k pronájmu pod Ještědem se saunou, mysliveckou stodolou a zahradou. Celý objekt jen pro
              vás, až pro 15 osob.
            </p>
            <div className="hero-actions">
              <Link href="/cenik-a-terminy" className="btn btn-primary">Volné termíny a ceník</Link>
              <Link href="/fotogalerie" className="btn btn-outline-light">Fotogalerie</Link>
            </div>
            <p className="hero-rating">
              <span aria-hidden="true">★★★★★</span> Hodnocení {site.rating.value} na e-chalupy.cz
            </p>
          </div>
        </section>

        <section className="highlights">
          <div className="container highlights-grid">
            {highlights.map((h) => (
              <div key={h.value} className="highlight">
                <strong>{h.value}</strong>
                <span>{h.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="section">
        <div className="container split">
          <div>
            <h2>Stylové ubytování v kraji Karolíny Světlé</h2>
            <p>
              Naše chalupa je 200 let stará, po rekonstrukci stylově a romanticky sladěná ve venkovském stylu
              s kachlovými kamny a saunou. Nejvíce lidé obdivují mysliveckou stodolu s vnitřním grilem, pecí
              a pípou se společenským posezením.
            </p>
            <p>
              Objekt je ideální pro skupinovou, firemní či rodinnou rekreaci. Najdete zde soukromí, krásné klidné
              prostředí, zahradu s ovocnými stromy, potok, lesy, zábavu i sportovní vyžití. Chalupa má přilehlé
              zahrádky s možností posezení před i za domem, naproti domu je větší zahrada s ovocnými stromy, keři
              a ohništěm.
            </p>
            <Link href="/ubytovani" className="text-link">Vše o ubytování a vybavení</Link>
          </div>
          <PhotoSet photos={inCategory("chalupa-pred-domem", "chalupa")} show={1} className="photo-single" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="center">Co na vás čeká</h2>
          <div className="cards">
            <article className="card">
              <PhotoSet photos={inCategory("stodola-posezeni", "stodola")} show={1} className="card-photo" sizes="(max-width: 700px) 100vw, 33vw" />
              <div className="card-body">
                <h3>Myslivecká stodola</h3>
                <p>
                  Tři velké stoly pro více než 15 osob, gril s rožněm, udírna, pec na pizzu a chléb, kuchyňský
                  kout a pípa. Večer se tu bavíte a spící děti v chalupě nerušíte.
                </p>
              </div>
            </article>
            <article className="card">
              <PhotoSet photos={inCategory("sauna-drevena-vana", "wellness")} show={1} className="card-photo" sizes="(max-width: 700px) 100vw, 33vw" />
              <div className="card-body">
                <h3>Sauna a dřevěná vana</h3>
                <p>
                  Wellness místnost v přízemí má finskou saunu, sprchu a dřevěnou vanu na teplou i studenou
                  vodu. Po lyžování nebo výletě přijde vhod.
                </p>
              </div>
            </article>
            <article className="card">
              <PhotoSet photos={inCategory("spolecenska-mistnost", "spolecne")} show={1} className="card-photo" sizes="(max-width: 700px) 100vw, 33vw" />
              <div className="card-body">
                <h3>Společné chvíle u pece</h3>
                <p>
                  Společenská místnost s velkým stolem pro 15 osob, nadstandardně vybavená kuchyně s kávovarem
                  a pec s krbem, za kterou se dá ohřát.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split-reverse">
          <PhotoSet photos={inCategory("okoli-jested", "okoli")} show={1} className="photo-single" />
          <div>
            <h2>Golf, kola, lyže i houby za humny</h2>
            <p>
              Chalupa stojí nedaleko golfového hřiště Golf Ještěd, proto je oblíbená u golfistů i rodin, které
              mohou trávit čas v přírodním lanovém parku Horka. Ski areál Ještěd je 15 minut autem a přímo kolem
              chalupy vede pěší stezka Po stopách Karolíny Světlé.
            </p>
            <Link href="/okoli" className="text-link">Tipy na výlety v okolí</Link>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="center">Co o nás říkají hosté</h2>
          <div className="reviews reviews-home">
            {reviews.slice(0, 3).map((r) => (
              <figure key={r.name + r.stay} className="review">
                <div className="stars" aria-hidden="true">★★★★★</div>
                <blockquote>{r.text.length > 260 ? r.text.slice(0, r.text.lastIndexOf(" ", 260)) + "…" : r.text}</blockquote>
                <figcaption>
                  {r.name} {r.group}, {r.stay}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="center">
            <Link href="/recenze" className="text-link">Všechny recenze</Link>
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
