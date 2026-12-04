import type { MetadataRoute } from "next";
import { SERVICES, INDUSTRIES, LOCATIONS, abs } from "@/lib/site";

// Case study slugs live here so the sitemap does not depend on page content.
const WORK = ["sitewise", "venue-operating-system", "practice-website", "sticker-studio", "quote-generator"];

export default function sitemap(): MetadataRoute.Sitemap {
  const top = ["/how-we-work", "/services", "/industries", "/locations", "/work", "/examples", "/demo", "/stack", "/articles", "/faq", "/about", "/book"];
  const legal = ["/privacy", "/terms"];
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
    ...WORK.map((s) => entry(`/work/${s}`, 0.7)),
    ...legal.map((p) => entry(p, 0.2, "yearly")),
  ];
}
