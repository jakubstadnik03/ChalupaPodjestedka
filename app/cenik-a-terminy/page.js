import PageIntro from "@/components/PageIntro";
import Calendar from "@/components/Calendar";
import InquiryForm from "@/components/InquiryForm";
import { getAvailability } from "@/lib/availability";
import { pricing, site } from "@/lib/site";

export const metadata = {
  title: "Ceník a volné termíny",
  description:
    "Ceník pronájmu chalupy Podještědka a kalendář obsazenosti. Víkend od 19 000 Kč, týden od 39 000 Kč za celý objekt až pro 15 osob. Nezávazná poptávka termínu.",
  alternates: { canonical: "/cenik-a-terminy" },
};

function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}. ${m}. ${y}`;
}

export default async function CenikPage() {
  const availability = await getAvailability();

  return (
    <>
      <PageIntro
        title="Ceník a volné termíny"
        lead="Chalupa se pronajímá celoročně jako celý objekt pro 2–15 osob, nejčastěji na týden nebo na víkend."
      />

      <section className="section" id="terminy">
        <div className="container">
          <h2>Volné termíny</h2>
          <p>
            Kalendář přebíráme z našeho inzerátu na e-chalupy.cz. Termín si u nás prosím vždy ověřte poptávkou,
            obsazenost se může měnit.
          </p>
          {!availability.live && (
            <p className="note">
              Aktuální obsazenost se teď nepodařilo načíst. Zobrazujeme stav k {formatDate(availability.updated)}
              ; čerstvé údaje najdete v{" "}
              <a href={`${site.listingUrl}#volne-terminy`} target="_blank" rel="noopener">
                inzerátu na e-chalupy.cz
              </a>
              .
            </p>
          )}
          <Calendar reservations={availability.reservations} />
        </div>
      </section>

      <section className="section section-alt" id="cenik">
        <div className="container">
          <h2>Ceník</h2>
          <div className="table-wrap">
            <table className="price-table">
              <thead>
                <tr>
                  <th scope="col">Období</th>
                  <th scope="col">Týden</th>
                  <th scope="col">Víkend</th>
                </tr>
              </thead>
              <tbody>
                {pricing.seasons.map((s) => (
                  <tr key={s.name}>
                    <th scope="row">
                      {s.name}
                      <small>{s.period}</small>
                    </th>
                    <td>{s.week}</td>
                    <td>{s.weekend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted">Ceny jsou za celý objekt bez DPH.</p>

          <h3>Svátky a prázdniny</h3>
          <div className="special-prices">
            {pricing.special.map((s) => (
              <div key={s.name} className="special-price">
                <strong>{s.name}</strong>
                <span className="price">{s.price}</span>
                <span className="muted">{s.note}</span>
              </div>
            ))}
          </div>

          <div className="facts">
            <div>
              <h3>Co je dobré vědět</h3>
              <ul className="list">
                {pricing.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>V ceně pobytu</h3>
              <p>{pricing.included}</p>
              <h3>Záloha a platba</h3>
              <p>{pricing.deposit}</p>
            </div>
            <div>
              <h3>Storno podmínky</h3>
              <ul className="list">
                {pricing.cancellation.map((c) => (
                  <li key={c.when}>
                    {c.when}: <strong>{c.fee}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="poptavka">
        <div className="container narrow">
          <h2>Nezávazná poptávka termínu</h2>
          <p>
            Napište nám, kdy a v kolika lidech chcete přijet. Můžete také zavolat na{" "}
            <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a>.
          </p>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
