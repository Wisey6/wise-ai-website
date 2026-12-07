// Case studies. Every claim here comes from the old site (work.html, index.html)
// or from the SiteWise facts in the build brief. All clients stay anonymous.

export type CaseStudy = {
  slug: string;
  /** Short name used in lists and breadcrumbs. */
  name: string;
  /** Eyebrow, e.g. the kind of build and the industry. */
  kicker: string;
  title: string;
  dim: string;
  lede: string;
  metaTitle: string;
  metaDescription: string;
  /** One or two sentences for the /work list. */
  summary: string;
  /** Before, what we saw, what we built, what changed. */
  arc: { before: string; saw: string; sawLabel?: string; built: string; changed: string };
  stats?: { value: string; label: string }[];
  modulesTitle: string;
  modulesDim: string;
  modules: { name: string; text: string; status?: string }[];
  shot?: { src: string; width: number; height: number; alt: string; caption: string };
  owns: string[];
  service: { href: string; label: string };
  industry?: { href: string; label: string };
  /** True for custom apps that must never read as a product for sale. */
  notProduct?: boolean;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "sitewise",
    name: "SiteWise",
    kicker: "Custom app · concreting",
    title: "SiteWise.",
    dim: "Built for one concreting business.",
    lede: "Jobs, pours, crews, timesheets, quotes and invoices in one app, shaped around how one concreting business already works. It came out of working inside that business, not out of a product catalogue.",
    metaTitle: "SiteWise: a custom app for one concreting business",
    metaDescription:
      "How working inside one concreting business produced SiteWise: jobs, pours, crews, timesheets, quotes and invoices in one app. Built for that business, not sold.",
    summary:
      "Jobs, pours, crews, phone timesheets, quotes, invoices and an assistant the owner can ask. Built for one concreting business and not sold as a product.",
    arc: {
      before:
        "Concreting runs on timing. Pours have to be booked, crews have to be in the right place, hours have to be recorded and approved, and quotes and invoices have to go out. All of it has to be tracked somewhere, and the owner needs to see it without chasing it.",
      saw: "We built it from inside the business, around how its crews already work: how jobs are set up, how pours are planned, how crews are moved around and how hours come back from site. The app follows that, rather than asking the business to fit a template.",
      built:
        "One app for the whole operation: jobs and pours, crews and rostering, timesheets from the phone with an approval queue, client records, draft quotes, documents, invoicing with a money summary, a schedule, who is on now, nudges for things that need attention, and an assistant the owner can ask.",
      changed:
        "The work now lives in one place. Crews put their hours in from the phone and the owner approves them from a queue. Quotes and client records are tied to each job. The schedule and who is on now are one screen away, the system nudges when something needs attention, and the owner can simply ask the assistant.",
    },
    modulesTitle: "What it covers.",
    modulesDim: "One business's way of working.",
    modules: [
      { name: "Jobs and pours", text: "Every job and every pour planned in one place, with what is coming up and what is done." },
      { name: "Crews and rostering", text: "Who is on which crew, and where each crew needs to be." },
      { name: "Timesheets from the phone", text: "Crews record their hours on site from their phone. The owner approves them from a queue." },
      { name: "Clients", text: "Client records tied to the jobs done for them." },
      { name: "Draft quotes", text: "Quotes drafted against the job, ready for the owner to check and send." },
      { name: "Documents", text: "Job documents kept in the app, where the team can find them." },
      { name: "Invoicing and money summary", text: "Invoices raised from the work done, and a summary of where the money stands." },
      { name: "Schedule and who's on now", text: "The week ahead at a glance, and who is working right now." },
      { name: "Nudges", text: "Prompts for the things that need attention, before they become a problem." },
      { name: "An assistant the owner can ask", text: "Plain questions about the business, answered from the business's own records." },
    ],
    owns: [
      "Built on the business's own accounts, like everything we build.",
      "Shaped around that business's jobs, crews and paperwork, not a template.",
      "It belongs to that business. We do not sell it, licence it or set it up for anyone else.",
    ],
    service: { href: "/services/business-operating-system", label: "Business operating system" },
    industry: { href: "/industries/trades", label: "Trades" },
    notProduct: true,
  },
  {
    slug: "venue-operating-system",
    name: "Venue operating system",
    kicker: "Business operating system · family entertainment venue, regional QLD",
    title: "A whole venue, connected into one system.",
    dim: "Giving the owners their time back.",
    lede: "A multi-attraction family entertainment venue (bowling, arcade, café, parties and leagues), run hands-on by its two owners. We ran a structured audit, then connected the venue's systems into one operating system, highest-value, lowest-risk work first.",
    metaTitle: "Venue operating system: a family entertainment venue",
    metaDescription:
      "How we audited a regional Queensland family entertainment venue and connected leagues, party bookings, rostering and reporting into one live operating system.",
    summary:
      "Bowling, arcade, café, parties and leagues, connected into one live screen the owners can check and ask questions of. Four modules live.",
    arc: {
      before:
        "The venue was run hands-on by its two owners. They wanted it to run more efficiently, with less repetitive manual work, so they could step back from the day-to-day.",
      saw: "An on-site audit: one-on-one with the owners about their goals and friction, time with the staff doing the actual work to find the real bottlenecks, and direct observation of how their systems are wired together, where data moves, and where it gets re-typed by hand. Every workflow was then scored on how much time it eats, how repeatable it is, how structured its data is and how risky it would be to get wrong.",
      built:
        "One operating system on the venue's own accounts and tools, built lowest-risk first: league attendance and participation, a party and group booking system, an assisted roster builder, and follow-ups, data entry and reporting. Every module feeds one live screen the owners can check and ask questions of.",
      changed:
        "All four modules are live. League attendance no longer runs on paper, spreadsheets and memory, and party bookings and deposits come in without a staff member handling every one by hand. The roster starts as a draft, and reminders, data entry and reporting run in the background. Each module hands a little more of the repetitive work to the system, and a little more time back to the owners.",
    },
    stats: [
      { value: "2 days/wk", label: "The owners' goal: down to two days a week, within three years" },
      { value: "6+", label: "Repetitive workflows identified as automatable in the audit" },
      { value: "First", label: "Wise AI's first business to convert from audit to an ongoing retainer" },
    ],
    modulesTitle: "What we connected.",
    modulesDim: "Lowest-risk first.",
    modules: [
      {
        name: "League attendance and participation",
        status: "Live",
        text: "The first wedge: a single, always-current view of who is in each league, who showed up each week, and payments reconciled against attendance, replacing paper, spreadsheets and memory, with nothing re-keyed. Low risk, structured data, immediate relief.",
      },
      {
        name: "Party and group booking system",
        status: "Live",
        text: "A self-serve widget for birthday parties and functions with the venue's own payment checkout, so bookings and deposits come in without a staff member handling every one by hand.",
      },
      {
        name: "Assisted roster builder",
        status: "Live",
        text: "An assisted draft that reads party demand and owner availability to build the weekly roster. Deliberately kept as a draft assistant: the venue's existing rostering system stays the source of record for pay and award compliance, because that is exactly the kind of thing you do not rush.",
      },
      {
        name: "Follow-ups, data entry and reporting",
        status: "Live",
        text: "Booking reminders, back-office data entry and simple performance reporting, rolled out once the first modules were running.",
      },
    ],
    shot: {
      src: "/work/venue-os.jpg",
      width: 3200,
      height: 2000,
      alt: "The venue's operating system on one screen: revenue by stream, upcoming parties and deposits, lanes in use, league attendance, busy hours, and an assistant panel answering questions. Client name, figures and customer details are hidden.",
      caption: "Representative screen of the delivered system. Client name, figures and customer details are hidden.",
    },
    owns: [
      "Every module is built on the venue's own accounts and tools.",
      "The venue's existing rostering system stays the source of record for pay and award compliance.",
      "One live screen the owners can check and ask questions of.",
    ],
    service: { href: "/services/business-operating-system", label: "Business operating system" },
    industry: { href: "/industries/venues-hospitality", label: "Venues and hospitality" },
  },
  {
    slug: "practice-website",
    name: "Private practice website",
    kicker: "Website · rebuild and migration",
    title: "A private practice, on a site of its own.",
    dim: "Off the monthly builder fees.",
    lede: "We coordinated a new website for a private practice and moved it off the Wix- and Shopify-style platforms it was paying for every month.",
    metaTitle: "Private practice website: off the monthly builder fees",
    metaDescription:
      "How we moved a private practice off monthly website-builder fees onto a site of its own, paying only for domain and hosting, with secure client sign-up.",
    summary: "Off the monthly website-builder fees. The practice now pays only for its domain and hosting, with secure new-client sign-up built in.",
    arc: {
      before: "The practice was paying every month for Wix- and Shopify-style website platforms.",
      sawLabel: "What we saw",
      saw: "Monthly fees going to platforms for a website the practice did not own outright, and new clients who needed a secure, straightforward way to sign up.",
      built:
        "A new site of the practice's own, live on its own domain: services, approach and FAQ pages, a calm, credible design that puts new clients at ease on any device, and secure new-client sign-up built right into the site.",
      changed:
        "No more monthly website-builder subscription fees. The practice now pays only for its domain and hosting, and new clients sign up through a secure process built into the site.",
    },
    modulesTitle: "What the site does.",
    modulesDim: "Simple, and theirs.",
    modules: [
      { name: "No more builder subscription", text: "No more monthly website-builder subscription fees." },
      { name: "Domain and hosting only", text: "The practice pays only for its domain and hosting." },
      { name: "Secure client sign-up", text: "Secure new-client sign-up built into the site." },
      { name: "Calm, credible design", text: "A design that puts new clients at ease, on any device." },
      { name: "Services, approach and FAQ", text: "Services, approach and FAQ pages, live on the practice's own domain." },
    ],
    shot: {
      src: "/work/practice-site.jpg",
      width: 1400,
      height: 875,
      alt: "Home page of the private practice's new website: a calm mountain landscape behind the heading, with a View services button. The practice name is blurred.",
      caption: "The live site. The practice name and details are blurred.",
    },
    owns: ["The site is live on the practice's own domain.", "The practice pays only for its domain and hosting.", "No platform subscription to keep paying."],
    service: { href: "/services/automations", label: "Automations" },
    industry: { href: "/industries/clinics-allied-health", label: "Clinics and allied health" },
  },
  {
    slug: "sticker-studio",
    name: "Custom sticker studio",
    kicker: "Website and live product tool",
    title: "A sticker studio with a live customiser.",
    dim: "Price and proof on every change.",
    lede: "A marketing site with a live customiser at its centre: customers pick a finish, shape and size, watch the price and proof preview update in real time as they resize, then check out.",
    metaTitle: "Custom sticker studio: live customiser and checkout",
    metaDescription:
      "A sticker studio website with a live customiser: finish, shape and size update the price and proof preview in real time, then real checkout and no-code pricing.",
    summary: "Live pricing and proof preview on every change, then real checkout. The studio changes its own pricing from a no-code admin page.",
    arc: {
      before: "Custom stickers come with a lot of choices: finish, shape, size and artwork. Every one of them changes the price.",
      sawLabel: "What we saw",
      saw: "A fixed price list does not fit a product where every choice moves the price. Customers want to see the price and what they will get before they pay, and the studio needed to own its pricing rather than wait on a developer to change it.",
      built:
        "A marketing site with a live customiser and checkout: real-time custom sizing with the price and preview updating on every change, drag-and-drop artwork with an instant proof preview, live checkout with real payment, and a no-code admin page for pricing.",
      changed:
        "Customers build their sticker, see the price and a proof as they go, and pay in one place. The studio changes its pricing itself, whenever it likes.",
    },
    modulesTitle: "What the customiser does.",
    modulesDim: "From artwork to checkout.",
    modules: [
      { name: "Real-time custom sizing", text: "Price and preview update on every change." },
      { name: "Drag-and-drop artwork", text: "Customers drop in their artwork and see an instant proof preview." },
      { name: "Live checkout", text: "Live checkout with real payment." },
      { name: "No-code pricing admin", text: "A no-code admin page to change pricing anytime." },
    ],
    shot: {
      src: "/work/sticker-customizer.png",
      width: 1400,
      height: 875,
      alt: "The sticker studio's live customiser: a heading reading Build your custom sticker, an artwork upload area, and buttons to choose the finish and the shape or cut. The studio's brand is blurred.",
      caption: "The live customiser. The studio's brand is blurred.",
    },
    owns: ["Live on the studio's own accounts.", "Pricing is changed by the studio, from its own admin page, with no code."],
    service: { href: "/services/automations", label: "Automations" },
  },
  {
    slug: "quote-generator",
    name: "Automatic quote generator",
    kicker: "Embeddable tool",
    title: "An automatic quote generator.",
    dim: "An estimate before the first call.",
    lede: "An embeddable calculator that gives visitors an instant, itemised estimate as they answer a few questions, then captures them as a priced lead.",
    metaTitle: "Automatic quote generator: instant itemised estimates",
    metaDescription:
      "An embeddable quote calculator that gives visitors an instant itemised estimate, captures them as a priced lead and emails the quote to the business.",
    summary: "An instant, itemised estimate as visitors answer a few questions, then a priced lead emailed straight to the business.",
    arc: {
      before: "Getting a rough price usually means a phone call or an email, and someone at the business working the estimate out by hand.",
      sawLabel: "What we saw",
      saw: "A price shown on a website has to be one the business can stand behind. So the estimate has to be quick for the visitor, and the final numbers cannot be left to the visitor's browser.",
      built:
        "A reusable live-estimate widget. Visitors answer a few questions and see an itemised estimate as they tap. When they ask for the quote, it is recomputed and emailed server-side, so the numbers can't be gamed. Each business gets its own questions and prices: config, not new code.",
      changed:
        "Visitors get an itemised estimate while they are still on the site, and the business gets a lead that arrives already priced, straight to its inbox.",
    },
    modulesTitle: "What the tool does.",
    modulesDim: "Estimate, capture, send.",
    modules: [
      { name: "Instant itemised estimate", text: "The estimate updates live as visitors tap through the questions." },
      { name: "Priced lead capture", text: "Captures the visitor as a priced lead." },
      { name: "Emailed to the business", text: "Emails the lead straight to the business, with the quote recomputed server-side." },
      { name: "Reusable", text: "Reusable across clients: config, not new code." },
    ],
    shot: {
      src: "/work/quote-calculator.png",
      width: 720,
      height: 900,
      alt: "The quote generator set up as a demo for a painting job: questions about storeys, rooms, doors, hallways and colours, an indicative price range with an itemised breakdown, and a form asking where to send the quote. Demo figures only.",
      caption: "The tool in demo form. The figures are demo data, not a real client's prices.",
    },
    owns: [
      "Runs on the business's own site and accounts.",
      "Its own questions and prices, set in config.",
      "Leads are emailed straight to the business.",
    ],
    service: { href: "/services/automations", label: "Automations" },
    industry: { href: "/industries/trades", label: "Trades" },
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
