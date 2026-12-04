import type { Metadata } from "next";
import { SITE } from "./site";

/** Title, description, canonical and share tags for one page. */
export function pageMeta(o: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  return {
    title: o.title,
    description: o.description,
    alternates: { canonical: o.path },
    openGraph: { title: o.title, description: o.description, url: o.path, siteName: SITE.name, locale: "en_AU", type: o.type ?? "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Wise AI" }] },
    twitter: { card: "summary_large_image", title: o.title, description: o.description, images: ["/og-image.png"] },
  };
}
