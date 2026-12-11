import data from "@/data/photos.json";

export const photos = data;

const bySlug = new Map(data.map((p) => [p.slug, p]));

export function photo(slug) {
  const p = bySlug.get(slug);
  if (!p) throw new Error(`Neznámá fotka: ${slug}`);
  return p;
}

export const categories = [
  { id: "chalupa", title: "Chalupa zvenku" },
  { id: "spolecne", title: "Společné prostory" },
  { id: "wellness", title: "Sauna a wellness" },
  { id: "stodola", title: "Stodola" },
  { id: "apartman-1", title: "Apartmán č. 1" },
  { id: "apartman-2", title: "Apartmán č. 2" },
  { id: "apartman-3", title: "Apartmán č. 3 a podkroví" },
  { id: "apartman-5", title: "Apartmán č. 5" },
  { id: "zahrada", title: "Zahrada" },
  { id: "zima", title: "Chalupa v zimě" },
  { id: "okoli", title: "Okolí" },
];
