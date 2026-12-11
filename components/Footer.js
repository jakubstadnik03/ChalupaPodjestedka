import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  const c = site.contact;
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-title">Chalupa Podještědka</p>
          <p>
            Roubená chalupa k pronájmu v Rozstání pod Ještědem. Sauna, stodola s grilem a zahrada pro rodiny,
            skupiny přátel i firemní pobyty až pro 15 osob.
          </p>
        </div>
        <div>
          <p className="footer-heading">Kontakt</p>
          <address>
            {c.person}
            <br />
            {c.street}, {c.postalCode} {c.city}
            <br />
            <a href={`tel:${c.phoneHref}`}>{c.phone}</a>
            <br />
            <a href={`mailto:${c.email}`}>{c.email}</a>
            <br />
            IČO: {c.ico}
          </address>
        </div>
        <div>
          <p className="footer-heading">Stránky</p>
          <ul className="footer-links">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <a href={site.listingUrl} target="_blank" rel="noopener">
                Inzerát na e-chalupy.cz
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
