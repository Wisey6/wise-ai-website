import { SITE, abs } from "./site";

type Json = Record<string, unknown>;

export const orgId = `${SITE.url}/#business`;

export function businessSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": orgId,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    email: SITE.email,
    slogan: SITE.tagline,
    description: SITE.description,
    image: abs("/og-image.png"),
    logo: abs("/favicon.png"),
    address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country },
    areaServed: ["Brisbane", "Gold Coast", "Sunshine Coast", "Ipswich", "Logan", "Moreton Bay", "South East Queensland"].map((name) => ({ "@type": "Place", name })),
    identifier: { "@type": "PropertyValue", propertyID: "ABN", value: SITE.abn },
    founder: { "@type": "Person", name: "Tyler Wise" },
    knowsAbout: ["Business automation", "AI agents", "Custom software for small business", "Supabase", "PostgreSQL", "Vercel"],
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: abs(t.path) })),
  };
}

export function faqSchema(items: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function serviceSchema(s: { name: string; description: string; path: string; areaServed?: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.description,
    url: abs(s.path),
    provider: { "@id": orgId },
    areaServed: s.areaServed ?? "South East Queensland",
  };
}

export function articleSchema(a: { title: string; description: string; path: string; date: string; updated?: string }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url: abs(a.path),
    mainEntityOfPage: abs(a.path),
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    image: abs("/og-image.png"),
    author: { "@type": "Organization", "@id": orgId, name: SITE.name },
    publisher: { "@id": orgId },
  };
}
