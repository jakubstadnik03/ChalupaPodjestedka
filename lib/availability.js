import snapshot from "@/data/reservations-snapshot.json";
import { site } from "@/lib/site";

// Obsazenost se čte z inzerátu na e-chalupy.cz, kde ji majitelka spravuje.
// Inzerát má rezervace vložené přímo v HTML (window.propertyReservations).
// Veřejné API ani iCal odkaz inzerát nenabízí, proto je tu záloha:
// když se načtení nepovede, použije se poslední uložený stav ze souboru
// data/reservations-snapshot.json a stránka to návštěvníkovi řekne.

const SIX_HOURS = 60 * 60 * 6;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function clean(list) {
  if (!Array.isArray(list)) throw new Error("rezervace nejsou seznam");
  return list
    .filter((r) => r && DATE.test(r.from) && DATE.test(r.to) && r.from <= r.to)
    .map((r) => ({ from: r.from, to: r.to }));
}

export async function getAvailability() {
  try {
    const res = await fetch(site.listingUrl, {
      next: { revalidate: SIX_HOURS },
      headers: { "user-agent": "Mozilla/5.0" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const match = html.match(/window\.propertyReservations\s*=\s*(\[[\s\S]*?\]);/);
    if (!match) throw new Error("rezervace v inzerátu nenalezeny");
    return { reservations: clean(JSON.parse(match[1])), live: true, updated: null };
  } catch (err) {
    console.warn("Obsazenost z e-chalupy.cz se nepodařilo načíst:", err.message);
    return { reservations: clean(snapshot.reservations), live: false, updated: snapshot.updated };
  }
}

// Vrátí mapu den -> stav: "full" (obsazeno), "arrive" (příjezd odpoledne),
// "depart" (odjezd dopoledne).
export function dayStates(reservations) {
  const states = new Map();
  const set = (day, state) => {
    const prev = states.get(day);
    if (!prev) states.set(day, state);
    else if (prev !== state) states.set(day, "full");
  };
  for (const r of reservations) {
    const start = Date.parse(r.from + "T00:00:00Z");
    const end = Date.parse(r.to + "T00:00:00Z");
    if (start === end) {
      set(r.from, "full");
      continue;
    }
    set(r.from, "arrive");
    set(r.to, "depart");
    for (let t = start + 86400000; t < end; t += 86400000) {
      states.set(new Date(t).toISOString().slice(0, 10), "full");
    }
  }
  return states;
}
