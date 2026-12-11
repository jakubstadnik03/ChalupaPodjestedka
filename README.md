# Chalupa Podještědka

Web chalupy k pronájmu v Rozstání pod Ještědem. Next.js (App Router), nasazení na Vercelu.

## Spuštění

```bash
npm install
npm run dev
```

Web běží na http://localhost:3000. Produkční build: `npm run build`.

## Kde se co upravuje

| Co | Kde |
|---|---|
| Kontakt, ceník, vybavení, apartmány, recenze | `lib/site.js` |
| Texty jednotlivých stránek | `app/<stránka>/page.js` |
| Vzhled (barvy, písma, rozvržení) | `app/globals.css` |
| Menu a patička | `components/Header.js`, `components/Footer.js` |
| Seznam fotek, popisky a kategorie | `data/photos.json`, `lib/photos.js` |
| Soubory fotek (WebP 640 a 1600 px) | `public/fotky/` |
| SEO: titulky a popisy | `metadata` v každém `page.js`, společné v `app/layout.js` |
| Sitemap a robots | `app/sitemap.js`, `app/robots.js` |

## Kalendář obsazenosti

Stránka `/cenik-a-terminy` čte obsazenost z inzerátu na e-chalupy.cz (`lib/availability.js`),
kde ji majitelka spravuje. Data se obnovují nejvýše jednou za 6 hodin. Když se načtení
nepovede, zobrazí se poslední uložený stav z `data/reservations-snapshot.json` a odkaz na inzerát.

## Adresa webu

Kanonická adresa pro SEO je v `lib/site.js` (`site.url`). Při přechodu na vlastní doménu
ji změňte tam, nebo nastavte proměnnou prostředí `NEXT_PUBLIC_SITE_URL`.
