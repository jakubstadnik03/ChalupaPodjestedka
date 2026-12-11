import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { amenities, site } from "@/lib/site";

const heading = Playfair_Display({ subsets: ["latin", "latin-ext"], variable: "--font-heading", display: "swap" });
const body = Source_Sans_3({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Chalupa Podještědka – pronájem chalupy pod Ještědem pro 15 osob",
    template: "%s | Chalupa Podještědka",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "cs_CZ",
    siteName: site.name,
    title: "Chalupa Podještědka – pronájem chalupy pod Ještědem",
    description: site.description,
    url: "/",
    images: [{ url: "/og-chalupa-podjestedka.jpg", width: 1200, height: 630, alt: "Chalupa Podještědka v Rozstání pod Ještědem" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/logo-podjestedka.png", apple: "/logo-podjestedka.png" },
};

export const viewport = { themeColor: "#23382b" };

const lodging = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${site.url}/#chalupa`,
  name: site.name,
  description: site.description,
  url: site.url,
  image: [
    `${site.url}/fotky/chalupa-podjestedka-rozstani-1600.webp`,
    `${site.url}/fotky/stodola-posezeni-1600.webp`,
    `${site.url}/fotky/sauna-drevena-vana-1600.webp`,
  ],
  telephone: site.contact.phoneHref,
  email: site.contact.email,
  priceRange: "od 8 000 Kč za noc za celý objekt",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.contact.street,
    postalCode: site.contact.postalCode,
    addressLocality: site.contact.city,
    addressRegion: site.contact.region,
    addressCountry: "CZ",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  numberOfRooms: site.capacity.bedrooms,
  amenityFeature: amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  sameAs: [site.listingUrl],
};

export default function RootLayout({ children }) {
  return (
    <html lang="cs" className={`${heading.variable} ${body.variable}`}>
      <body>
        <a href="#obsah" className="skip-link">Přeskočit na obsah</a>
        <Header />
        <main id="obsah">{children}</main>
        <Footer />
        <JsonLd data={lodging} />
      </body>
    </html>
  );
}
