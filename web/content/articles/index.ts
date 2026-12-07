// Article metadata. The list page and the sitemap read this without importing MDX.
// To add an article: write content/articles/<slug>.mdx and add an entry here.

export type ArticleLink = { href: string; label: string; note: string };

export type Article = {
  slug: string;
  /** The on-page heading (h1). */
  title: string;
  /** Short name for the breadcrumb trail. */
  crumb: string;
  /** The <title> tag, under 60 characters. " | Wise AI" is added by the layout. */
  metaTitle: string;
  /** Meta description, 140 to 160 characters. */
  description: string;
  /** Publication date, fixed ISO date (YYYY-MM-DD). */
  date: string;
  updated?: string;
  /** Minutes, rounded up. */
  readingTime: number;
  /** The related box at the end: one service, one case study or example. /book is always added. */
  related: { service: ArticleLink; proof: ArticleLink };
};

const ALL: Article[] = [
  {
    slug: "ai-automation-cost-small-business",
    crumb: "What AI automation costs",
    title: "What does AI automation cost for a small business?",
    metaTitle: "What does AI automation cost for a small business?",
    description:
      "What drives the cost of AI automation for a small business: the three sizes of job, the running costs after launch, and the questions to ask any provider.",
    date: "2026-12-01",
    readingTime: 5,
    related: {
      service: { href: "/services/automations", label: "Automations", note: "Where most businesses start" },
      proof: { href: "/work/venue-operating-system", label: "Venue operating system", note: "A case study, built lowest-risk first" },
    },
  },
  {
    slug: "ai-receptionist-or-real-person-trades",
    crumb: "AI receptionist or a person",
    title: "AI receptionist or a real person: what should a trades business use?",
    metaTitle: "AI receptionist or a real person for a trades business?",
    description:
      "An honest look at AI receptionists for tradies: where AI answering fits, where a person must stay on the phone, and how to handle missed calls.",
    date: "2026-12-02",
    readingTime: 5,
    related: {
      service: { href: "/services/ai-agents", label: "AI agents", note: "Enquiries, bookings and follow-ups" },
      proof: { href: "/examples", label: "Examples", note: "How a missed call can become a booked job" },
    },
  },
  {
    slug: "custom-or-off-the-shelf-software",
    crumb: "Custom or off-the-shelf",
    title: "Custom-built or off-the-shelf software: which is right for your business?",
    metaTitle: "Custom-built or off-the-shelf software: which is right?",
    description:
      "When off-the-shelf software is the right answer, when a custom build makes sense, and how to tell the difference before you spend money on either one.",
    date: "2026-12-03",
    readingTime: 5,
    related: {
      service: { href: "/services/business-operating-system", label: "Business operating system", note: "Everything connected, on one screen" },
      proof: { href: "/work/sitewise", label: "SiteWise", note: "A custom app built for one concreting business" },
    },
  },
  {
    slug: "forward-deployed-engineer",
    crumb: "Forward deployed engineers",
    title: "What is a forward deployed engineer, and why should a local business care?",
    metaTitle: "What is a forward deployed engineer? A local business guide",
    description:
      "The forward deployed engineer, explained plainly: where the idea comes from, how it differs from consulting, and what it looks like inside a Brisbane business.",
    date: "2026-12-04",
    readingTime: 5,
    related: {
      service: { href: "/services/business-operating-system", label: "Business operating system", note: "What embedded work usually builds" },
      proof: { href: "/work/venue-operating-system", label: "Venue operating system", note: "An on-site audit, then one live system" },
    },
  },
];

/** Every article, newest first. */
export const ARTICLES: Article[] = [...ALL].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-12-01" to "1 December 2026", without touching the clock. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
