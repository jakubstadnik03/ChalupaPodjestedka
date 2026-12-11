import PageIntro from "@/components/PageIntro";
import InquiryForm from "@/components/InquiryForm";
import { site } from "@/lib/site";

export const metadata = {
  title: "Kontakt a mapa",
  description:
    "Kontakt na majitelku chalupy Podještědka: Rozstání 6, Světlá pod Ještědem. Telefon +420 723 838 086, kontaktní formulář a mapa.",
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  const c = site.contact;
  return (
    <>
      <PageIntro title="Kontakt" lead="Rádi vás uvítáme v kraji Karolíny Světlé v Podještědí." />
      <section className="section section-tight">
        <div className="container split split-top">
          <div>
            <h2>Kontaktní údaje</h2>
            <dl className="contact-list">
              <dt>Majitelka</dt>
              <dd>{c.person}</dd>
              <dt>Telefon</dt>
              <dd><a href={`tel:${c.phoneHref}`}>{c.phone}</a></dd>
              <dt>E-mail</dt>
              <dd><a href={`mailto:${c.email}`}>{c.email}</a></dd>
              <dt>Adresa</dt>
              <dd>{c.street}, {c.postalCode} {c.city}</dd>
              <dt>IČO</dt>
              <dd>{c.ico}</dd>
            </dl>
            <p>
              <a href={site.virtualTourUrl} target="_blank" rel="noopener" className="text-link">
                Virtuální prohlídka chalupy
              </a>
            </p>
            <p>
              <a href={site.listingUrl} target="_blank" rel="noopener" className="text-link">
                Inzerát na e-chalupy.cz
              </a>
            </p>
          </div>
          <div>
            <h2>Napište nám</h2>
            <InquiryForm />
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="container">
          <h2>Kde chalupu najdete</h2>
          <iframe
            className="map"
            title="Mapa – Chalupa Podještědka, Rozstání 6, Světlá pod Ještědem"
            src={site.mapEmbedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
