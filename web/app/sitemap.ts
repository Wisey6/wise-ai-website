import type { MetadataRoute } from "next";
import { SERVICES, INDUSTRIES, LOCATIONS, abs } from "@/lib/site";
import { ARTICLES } from "@/content/articles";
import { CASE_STUDIES } from "@/content/work";


export default function sitemap(): MetadataRoute.Sitemap {
  const top = ["/how-we-work", "/services", "/industries", "/locations", "/work", "/examples", "/demo", "/demo/quote", "/stack", "/articles", "/faq", "/about", "/book"];
  const legal = ["/privacy", "/terms", "/security", "/ai-use"];
  const entry = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: abs(path),
    changeFrequency,
    priority,
  });
  return [
    entry("/", 1, "weekly"),
    ...top.map((p) => entry(p, 0.8, p === "/articles" ? "weekly" : "monthly")),
    ...SERVICES.map((s) => entry(`/services/${s.slug}`, 0.9)),
    ...INDUSTRIES.map((s) => entry(`/industries/${s.slug}`, 0.8)),
    ...LOCATIONS.map((s) => entry(`/locations/${s.slug}`, 0.7)),
    ...CASE_STUDIES.map((s) => entry(`/work/${s.slug}`, 0.7)),
    ...ARTICLES.map((a) => ({ ...entry(`/articles/${a.slug}`, 0.6), lastModified: a.updated ?? a.date })),
    ...legal.map((p) => entry(p, 0.2, "yearly")),
  ];
}
