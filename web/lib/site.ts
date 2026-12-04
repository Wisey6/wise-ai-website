// One place for the facts every page repeats.
export const SITE = {
  name: "Wise AI",
  legalName: "Wise AI Solutions",
  url: "https://wise-ai.au",
  email: "tyler@wise-ai.au",
  abn: "74 653 249 265",
  city: "Brisbane",
  region: "QLD",
  country: "AU",
  tagline: "We build it inside your business. And stay until it runs.",
  description:
    "Wise AI works inside Brisbane businesses: we learn how the work really gets done, then build the automations, AI agents and custom systems that fit it. On your own accounts, and we stay until it runs.",
} as const;

export const NAV = [
  { href: "/how-we-work", label: "How we work" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/work", label: "Work" },
  { href: "/articles", label: "Articles" },
] as const;

export const SERVICES = [
  { slug: "automations", name: "Automations", short: "Invoice chasing, reminders, data entry" },
  { slug: "ai-agents", name: "AI agents", short: "Enquiries, bookings and follow-ups, 24/7" },
  { slug: "business-operating-system", name: "Business operating system", short: "Everything connected, live, on one screen" },
] as const;

export const INDUSTRIES = [
  { slug: "trades", name: "Trades", short: "Plumbers, electricians, builders, concreters" },
  { slug: "venues-hospitality", name: "Venues and hospitality", short: "Entertainment venues, cafes, restaurants" },
  { slug: "clinics-allied-health", name: "Clinics and allied health", short: "Physio, dental, chiro, psychology" },
  { slug: "professional-services", name: "Professional services", short: "Accountants, lawyers, real estate, agencies" },
] as const;

export const LOCATIONS = [
  { slug: "brisbane", name: "Brisbane" },
  { slug: "gold-coast", name: "Gold Coast" },
  { slug: "sunshine-coast", name: "Sunshine Coast" },
  { slug: "ipswich", name: "Ipswich" },
  { slug: "logan", name: "Logan" },
  { slug: "moreton-bay", name: "Moreton Bay" },
] as const;

export const abs = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;
