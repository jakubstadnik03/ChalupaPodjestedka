import PageIntro from "@/components/PageIntro";
import Gallery from "@/components/Gallery";
import Cta from "@/components/Cta";
import { categories, photos } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata = {
  title: "Fotogalerie",
  description:
    "Fotky chalupy Podještědka v Rozstání pod Ještědem: roubenka zvenku, apartmány, sauna s dřevěnou vanou, myslivecká stodola, zahrada a okolí.",
  alternates: { canonical: "/fotogalerie" },
};

export default function FotogaleriePage() {
  const groups = categories
    .map((c) => ({ ...c, photos: photos.filter((p) => p.cat === c.id) }))
    .filter((g) => g.photos.length > 0);

  return (
    <>
      <PageIntro
        title="Fotogalerie"
        lead={
          <>
            {photos.length} fotek chalupy, stodoly, zahrady a okolí. Chalupu si můžete projít i ve{" "}
            <a href={site.virtualTourUrl} target="_blank" rel="noopener">virtuální prohlídce</a>.
          </>
        }
      />
      <section className="section section-tight">
        <div className="container">
          <nav className="chips" aria-label="Části galerie">
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="chip">{g.title}</a>
            ))}
          </nav>
          <Gallery groups={groups} />
        </div>
      </section>
      <Cta />
    </>
  );
}
