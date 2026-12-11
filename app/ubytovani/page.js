import PhotoSet from "@/components/PhotoSet";
import { photo, photos } from "@/lib/photos";
import PageIntro from "@/components/PageIntro";
import Cta from "@/components/Cta";
import { amenities, apartments } from "@/lib/site";

export const metadata = {
  title: "Ubytování – apartmány, sauna a stodola",
  description:
    "Chalupa Podještědka nabízí 5 ložnic pro 2–15 osob, čtyři apartmány s vlastním sociálním zařízením, finskou saunu s dřevěnou vanou a stodolu s grilem, pecí a pípou.",
  alternates: { canonical: "/ubytovani" },
};

const inCategory = (first, cat) => [photo(first), ...photos.filter((p) => p.cat === cat && p.slug !== first)];

// Náhledy apartmánu jako první, za nimi zbytek fotek téhož apartmánu.
const apartmentPhotos = (a) => [
  ...a.photos.map(photo),
  ...photos.filter((p) => p.cat === a.id && !a.photos.includes(p.slug)),
];

export default function UbytovaniPage() {
  return (
    <>
      <PageIntro
        title="Ubytování na chalupě"
        lead="Chalupa se pronajímá celá, pro 2 až 15 osob. Po dobu pobytu ji máte jen pro sebe: 5 ložnic, 10 lůžek a 5 přistýlek."
        photo="spolecenska-mistnost"
      />

      <section className="section">
        <div className="container split">
          <div>
            <h2>Přízemí a společné prostory</h2>
            <p>
              Společenská místnost s lavicí a velkým stolem pro 15 osob, nadstandardně vybavená hlavní kuchyně
              s kávovarem, TV, křeslo a pec s krbem. Dále wellness místnost se saunou, sprchou a dřevěnou
              vanou, samostatné WC, úklidová místnost a pračka se sušičkou.
            </p>
            <p>
              Každá kuchyně má lednici s mrazákem, indukční varnou desku, troubu a mikrovlnku. Hlavní kuchyně
              má navíc myčku nádobí, kávovar na zrnkovou kávu, varnou konvici, toustovač, mixér a vinotéku.
            </p>
          </div>
          <PhotoSet photos={inCategory("hlavni-kuchyn", "spolecne")} show={1} className="photo-single" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2>Apartmány a pokoje</h2>
          <div className="apartments">
            {apartments.map((a) => (
              <article key={a.id} id={a.id} className="apartment">
                <PhotoSet
                  photos={apartmentPhotos(a)}
                  show={a.photos.length}
                  className="apartment-photos"
                  sizes="(max-width: 700px) 33vw, 20vw"
                />
                <div>
                  <p className="eyebrow">
                    {a.floor} · {a.capacity}
                  </p>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split-reverse">
          <PhotoSet photos={inCategory("sauna", "wellness")} show={1} className="photo-single" />
          <div>
            <h2>Wellness a sociální zařízení</h2>
            <p>Wellness místnost má saunu, sprchu a dřevěnou vanu na teplou i studenou vodu.</p>
            <p>
              Společné pro všechny je v přízemí samostatné WC, sprcha, sauna a dřevěná vana. Apartmán č. 1
              v přízemí má koupelnu se sprchou a WC. V patře jsou tři koupelny: apartmány č. 2 a č. 3 mají WC,
              umyvadlo a sprchu, apartmán č. 5 má WC a umyvadlo.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split">
          <div>
            <h2>Stodola a venkovní posezení</h2>
            <p>
              Stodola je uzavřená společná místnost s možností otevření vrat a dveří, která navazuje na
              chalupu. Jsou zde 3 velké stoly, židle a lavice pro více než 15 osob. Griluje se na dřevě či
              dřevěném uhlí, na kameni nebo na elektrickém točícím rožni, k dispozici je udírna a pec na pizzu
              a chléb.
            </p>
            <p>
              Součástí je kuchyňská část s plynovým sporákem, dřezem, lednicí a pípou na pivo či limonádu (sud
              lze po domluvě zařídit za příplatek). Schody vedou do podkroví s galerií a odpočinkovou
              místností. Najdete zde šipky, stolní fotbálek a hračky pro děti.
            </p>
            <p className="note">Stodola není vytápěná a v zimních měsících je v ní odpojená pípa i voda.</p>
          </div>
          <PhotoSet photos={inCategory("stodola-gril-pec", "stodola")} show={1} className="photo-single" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Vybavení chalupy</h2>
          <ul className="amenities">
            {amenities.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <div className="facts">
            <div>
              <h3>Vytápění</h3>
              <p>
                Celý objekt kromě stodoly vytápí tepelné čerpadlo. V přízemí je podlahové topení a kachlová
                kamna s krbem, kde si můžete přitopit dřevem. V prvním patře jsou radiátory, v koupelnách
                elektrické žebříky.
              </p>
            </div>
            <div>
              <h3>Doprava a parkování</h3>
              <p>
                Příjezd po obecní komunikaci až k chalupě. Parkování pro jedno auto přímo u chalupy, pro 4 auta
                na zpevněném stání na protějším pozemku patřícím k chalupě, další místa na příjezdové cestě.
              </p>
            </div>
            <div>
              <h3>Zahrada</h3>
              <p>
                Před domem i za domem je dvorek s posezením. Naproti přes silnici je větší zahrada s ovocnými
                stromy, keři, skalkou s bylinkami a ohništěm, vše k dispozici hostům.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
