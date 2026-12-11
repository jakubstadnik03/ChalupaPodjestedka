import Link from "next/link";
import { site } from "@/lib/site";

export default function Cta() {
  return (
    <section className="cta">
      <div className="container cta-inner">
        <div>
          <h2>Chcete přijet?</h2>
          <p>Podívejte se na volné termíny a pošlete nám nezávaznou poptávku. Ozveme se co nejdříve.</p>
        </div>
        <div className="cta-actions">
          <Link href="/cenik-a-terminy#poptavka" className="btn btn-light">
            Poptat termín
          </Link>
          <a href={`tel:${site.contact.phoneHref}`} className="btn btn-outline-light">
            {site.contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
