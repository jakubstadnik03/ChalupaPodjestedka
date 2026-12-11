import { nav, site } from "@/lib/site";

export default function sitemap() {
  return ["/", ...nav.map((item) => item.href)].map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: path === "/cenik-a-terminy" ? "daily" : "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
