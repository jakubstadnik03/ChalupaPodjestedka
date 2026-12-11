import PhotoSet from "@/components/PhotoSet";
import { photo, photos } from "@/lib/photos";
import PageIntro from "@/components/PageIntro";
import Cta from "@/components/Cta";

export const metadata = {
  title: "Okolí a výlety – golf, kola, lyže, Ještěd",
  description:
    "Tipy na výlety z chalupy Podještědka: Golf Ještěd 5 minut pěšky, Lesopark Horka, stezka Karolíny Světlé, cyklostezky, Ski areál Ještěd 15 minut autem, Liberec.",
  alternates: { canonical: "/okoli" },
};

const inCategory = (first, cat) => [photo(first), ...photos.filter((p) => p.cat === cat && p.slug !== first)];

export default function OkoliPage() {
  return (
    <>
      <PageIntro
        title="Okolí a výlety"
        lead="Přímo od chalupy lze vyrazit na pěší túry, cyklovýlety nebo na golf. Oblast pod Ještědem vyhledávají turisté, cyklisté i lyžaři."
        photo="okoli-jested"
      />

      <section className="section">
        <div className="container split">
          <div>
            <h2>Okolí chalupy</h2>
            <p>
              Lesopark Horka vás přivítá velikým obrem, přírodním lanovým parkem, stezkou s kvízem pro děti
              i dospělé a přírodním divadlem. Pěší stezka Po stopách Karolíny Světlé vede po cestě kolem naší
              chalupy.
            </p>
            <p>
              Obec Světlá pod Ještědem svým okolím a kostelem připomíná povídky Karolíny Světlé. V okolních
              lesích rostou na podzim houby a v létě borůvky.
            </p>
          </div>
          <PhotoSet photos={inCategory("lesopark-horka", "okoli")} show={1} className="photo-single" />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container split split-reverse">
          <PhotoSet photos={inCategory("golf-jested", "okoli")} show={1} className="photo-single" />
          <div>
            <h2>Golf</h2>
            <p>
              Pět minut pěšky od chalupy je plně zavlažované dvanáctijamkové hřiště Golf Ještěd. Je zde krytý
              driving, putting green, pitching a chipping green i cvičný bankr.
            </p>
            <p>
              Adventure golf, trochu podobný minigolfu, je věrná zmenšenina osmnáctijamkového hřiště. Golfová
              akademie se šesti kratšími jamkami je určená hlavně začátečníkům.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="facts facts-wide">
            <div>
              <h2>Cyklistika</h2>
              <p>
                Výlety si naplánujete podle obtížnosti. Oblíbený rodinný výlet vede po cyklostezce přes
                Osečnou a Hamr až do zmrzlinárny ve Stráži či Mimoni.
              </p>
              <p>
                Bike park Ještěd je pro náročnější bikery, má ale trasu i pro menší závodníky. Singltrek pod
                Smrkem nabízí přes 80 km tras ve čtyřech stupních obtížnosti.
              </p>
            </div>
            <div>
              <h2>Lyžování</h2>
              <p>
                Ski areál Ještěd je od chalupy 15 minut jízdy autem. Javorník, zaměřený na rodiny s dětmi
                a mírně pokročilé lyžaře, je asi 20 minut od chalupy.
              </p>
              <p>
                Jizerské hory a Bedřichov, ráj běžkařů a dějiště Jizerské padesátky, jsou zhruba 35 minut
                autem.
              </p>
            </div>
            <div>
              <h2>Turistika</h2>
              <p>
                Naučná stezka Karolíny Světlé, Lázně Kundratice se stezkami mezi rašeliništěm, Ralsko, Osečná,
                Hamr na Jezeře, Kryštofovo údolí a samozřejmě hora Ještěd.
              </p>
              <p>
                Čertova zeď je národní přírodní památka s pěknou procházkou lesem. Podještědské muzeum
                v Českém Dubě má mimo jiné i komendu.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container facts facts-wide">
          <div>
            <h2>Liberec</h2>
            <p>
              ZOO, botanická zahrada, Centrum Babylon s aquaparkem a lunaparkem, DinoPark, science centrum
              iQLANDIA s 3D planetáriem, plavecký bazén s tobogány, Severočeské muzeum a Oblastní galerie.
              Na velký nákup je to do Liberce asi 20 minut.
            </p>
          </div>
          <div>
            <h2>Kde se najíst</h2>
            <p>
              Nejbližší doporučená restaurace Golf Ještěd je 5 minut pěšky, vaří výborně a pizzu doveze až do
              chalupy. Pro větší skupiny je oblíbená restaurace Horka, další je na Statku v Javorníku, asi
              5 minut autem.
            </p>
          </div>
          <div>
            <h2>Nákupy</h2>
            <p>
              Samoobsluha v Rozstání a rybárna jsou 5 minut pěšky. Čerstvé výrobky z kozího mléka koupíte na
              kozí farmě v Javorníku. Využít můžete i rozvoz Rohlik.cz nebo Kosik.cz.
            </p>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
