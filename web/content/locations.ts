import type { IndustrySlug, ServiceSlug } from "./examples";
import { LOCATIONS } from "@/lib/site";

export type LocationSlug = (typeof LOCATIONS)[number]["slug"];

export type Location = {
  slug: LocationSlug;
  metaTitle: string;
  description: string;
  title: string;
  dim: string;
  lede: string;
  /** One line for the overview page. */
  summary: string;
  sections: { h: string; p: string[] }[];
  fit: { industry: IndustrySlug; why: string }[];
  examples: string[];
  service: ServiceSlug;
  proof: { href: string; label: string };
  faqs: { q: string; a: string }[];
};

/**
 * Each place gets its own substance: the business mix, where we expect to help, and how on-site work
 * runs from our Brisbane base. No local clients, figures or offices are claimed.
 */
export const LOCATION_PAGES: Location[] = [
  {
    slug: "brisbane",
    metaTitle: "AI and automation for Brisbane businesses",
    description:
      "Wise AI is a Brisbane business that works on site with local trades, clinics, venues and professional firms, building the automation and AI that fits them.",
    title: "Brisbane is home.",
    dim: "We are never far away.",
    lede: "We are based in Brisbane, so a day on site at your business is easy to arrange, and so is coming back. Here is who we work with across the city and how it runs.",
    summary: "Our home base. Professional firms and clinics across the city, venues in the inner suburbs, and the trades that keep it all running.",
    sections: [
      {
        h: "The businesses we see across Brisbane",
        p: [
          "Brisbane's business mix is broad. The CBD and the inner suburbs around it hold a lot of professional services: accountants, law firms, consultancies and agencies, many of them small teams where the partners still answer the phone. Fortitude Valley, South Brisbane and the dining strips of the inner suburbs carry a big share of the city's bars, cafes and restaurants. Clinics and allied health practices sit in suburban centres on every side of the river.",
          "Behind all of it are the trades who keep a growing city running: plumbers, electricians, builders and concreters, working out of vans and utes from one side of town to the other. That variety is why we do not arrive with a product for one kind of business. We arrive with a day set aside to learn how yours runs.",
        ],
      },
      {
        h: "Where we expect to help most",
        p: [
          "In the city and inner suburbs, it is usually professional firms and clinics. Their work runs through enquiries, bookings, documents and follow-ups, and a lot of it gets typed twice. For venues, it is bookings, deposits, rosters and the end-of-day numbers. For trades, it is the calls missed on the tools and the paperwork that waits for the evening.",
        ],
      },
      {
        h: "Working on site in Brisbane",
        p: [
          "Because we are based here, it is straightforward to be with you for day one, back again for launch, and in the room when something needs a look. Between visits we work inside your systems, on your own accounts, and your team can reach us directly.",
          "The rhythm is the same as everywhere: a day on site, two days mapping the three jobs that take the most hours, then the first system live on your accounts within about ten days. After launch we stay on call and keep building.",
        ],
      },
    ],
    fit: [
      { industry: "professional-services", why: "Enquiries, documents and follow-ups that eat the partners' evenings." },
      { industry: "clinics-allied-health", why: "Intake, reminders and recalls around the practice software you already use." },
      { industry: "venues-hospitality", why: "Bookings, deposits and rosters for the inner-city dining and venue scene." },
    ],
    examples: ["enquiry-qualified-and-booked", "new-patient-intake-before-arrival"],
    service: "ai-agents",
    proof: { href: "/work/practice-website", label: "A private practice website, rebuilt on its own domain" },
    faqs: [
      { q: "Are you actually based in Brisbane?", a: "Yes. Wise AI is a Brisbane business, and we travel across South East Queensland for on-site work." },
      { q: "Do you come to our office or work remotely?", a: "Both. Day one is always on site at your business. After that we work inside your systems and come back in person for launch and whenever it helps." },
      { q: "Which parts of Brisbane do you cover?", a: "All of it, north and south of the river, along with the surrounding regions. If you are in greater Brisbane, the on-site day is no trouble." },
      { q: "Can we meet before committing to anything?", a: "Start with a 15 minute call. If it sounds like a fit, the next step is the day on site. The scope and price are agreed before any build starts." },
    ],
  },
  {
    slug: "gold-coast",
    metaTitle: "AI and automation for Gold Coast businesses",
    description:
      "Automation and AI for Gold Coast venues, tourism operators, builders and trades. A Brisbane team that comes to you and builds on your accounts.",
    title: "Gold Coast businesses.",
    dim: "Built for the busy weeks.",
    lede: "The Gold Coast runs on visitors, hospitality and building. We come down from Brisbane, spend a day inside your business, and build systems that cope when everything happens at once.",
    summary: "Tourism, hospitality and construction, where demand swings with the holidays and the systems have to keep up.",
    sections: [
      {
        h: "What the Coast runs on",
        p: [
          "Tourism and hospitality are the obvious ones: accommodation, tours, restaurants, bars and cafes along the coast, with Surfers Paradise and Broadbeach at the busy centre. Behind them sits a large construction sector, from apartment towers to new homes and renovations, and with it the trades: concreters, electricians, plumbers, tilers and builders. Southport, the Coast's business centre and home to a major hospital precinct, adds clinics, health and professional services.",
          "Many of these businesses share one thing: demand that swings. School holidays, long weekends and big events bring a rush of enquiries, bookings and shifts, then it eases off again. Systems that cope in a quiet week often fall over in a busy one, and the owner ends up filling the gaps by hand.",
        ],
      },
      {
        h: "Where we expect to help most",
        p: [
          "Venues and tourism operators: enquiries answered at night and on weekends from real availability, deposits taken without a staff member touching them, and roster gaps filled quickly when the rush arrives. Trades and builders: missed calls answered from the site, quotes sent while the customer is still keen, and timesheets that match hours to jobs across several sites. Clinics in Southport and the suburbs get the same reminders, intake and waitlist systems we build in Brisbane.",
        ],
      },
      {
        h: "Working on site on the Gold Coast",
        p: [
          "We are based in Brisbane and travel to you; we do not have a Gold Coast office. It is a straight run down the M1, so a day on site at your venue, office or yard is easy to arrange, and we come back for launch. Between visits we work inside your systems, on your own accounts.",
          "If your business is seasonal, tell us your busy periods on the first call. We plan the build around them where we can, so the first system is running before the rush rather than in the middle of it.",
        ],
      },
    ],
    fit: [
      { industry: "venues-hospitality", why: "Enquiries, deposits and rosters that have to stretch for the holiday rush." },
      { industry: "trades", why: "Builders and trades juggling calls, quotes and crews across several sites." },
      { industry: "clinics-allied-health", why: "Reminders, intake and waitlists for practices around Southport and beyond." },
    ],
    examples: ["party-enquiry-paid-deposit", "roster-gap-shift-filled"],
    service: "ai-agents",
    proof: { href: "/work/venue-operating-system", label: "The venue operating system case study" },
    faqs: [
      { q: "Do you have an office on the Gold Coast?", a: "No. We are based in Brisbane and travel to the Gold Coast for the on-site work. Everything else happens inside your systems, on your accounts." },
      { q: "Can you have something running before the holidays?", a: "We plan around your busy periods where we can. Tell us when they are on the first call and we will say honestly what can be live before then." },
      { q: "We run tours or accommodation, not a venue. Does this fit?", a: "Usually. The common work is the same: enquiries, bookings, deposits, reminders and rosters. The day on site tells us what fits your business." },
      { q: "Can the assistant answer enquiries late at night?", a: "Yes. It answers at any hour from information you approve, such as availability, prices and policies, and passes anything it cannot answer to your team for the morning." },
    ],
  },
  {
    slug: "sunshine-coast",
    metaTitle: "AI and automation for Sunshine Coast businesses",
    description:
      "Automation and AI for Sunshine Coast clinics, tourism, hospitality and trades. We travel up from Brisbane, work on site and build on your own accounts.",
    title: "Sunshine Coast businesses.",
    dim: "Small teams, busy days.",
    lede: "From Caloundra to Maroochydore and up into the hinterland, the Coast's businesses are busy and often run lean. We come up from Brisbane for a day on site, then build systems that take on the repetitive work.",
    summary: "Health and allied health, tourism and hospitality, and the builders of a growing region, often run by small, stretched teams.",
    sections: [
      {
        h: "What the Coast runs on",
        p: [
          "Health is a big part of the region, anchored by Sunshine Coast University Hospital at Birtinya and a wide spread of allied health practices: physio, chiro, dental, psychology and more. Tourism and hospitality bring visitors to Mooloolaba, Caloundra and the beaches in between, and keep cafes and restaurants busy from the coast to the hinterland towns. A region that keeps growing also needs builders and trades, from new homes to renovations.",
          "Many of these are small teams where the owner also covers reception, rosters or quoting. That is where a system that quietly does the routine work makes the biggest difference: it is the extra pair of hands a small business cannot always hire.",
        ],
      },
      {
        h: "Where we expect to help most",
        p: [
          "Clinics and allied health first: intake forms completed before the first visit, reminders patients can reply to, and recalls and waitlists that refill gaps in the book, all inside your existing practice software. For cafes, restaurants and tourism operators, enquiries and bookings handled out of hours. For trades, calls, quotes and invoices that do not wait for the weekend.",
        ],
      },
      {
        h: "Working on site on the Sunshine Coast",
        p: [
          "We are based in Brisbane and travel up the Bruce Highway to you; we do not have a Sunshine Coast office. We plan the on-site day as a full day with your team, so the trip earns its keep, and we come back for launch. In between, we work inside your systems on your own accounts, and you can reach us directly when something needs attention.",
          "For clinics, patient information stays in your own practice software. We work within the Australian Privacy Principles and design each build so health information is not copied anywhere it does not need to be.",
        ],
      },
    ],
    fit: [
      { industry: "clinics-allied-health", why: "Intake, reminders, recalls and waitlists for small, busy practices." },
      { industry: "venues-hospitality", why: "Out-of-hours enquiries and bookings for cafes, restaurants and visitors." },
      { industry: "trades", why: "Calls, quotes and invoices for builders and trades in a growing region." },
    ],
    examples: ["cancellation-refilled-from-waitlist", "recalls-and-reminders"],
    service: "automations",
    proof: { href: "/work/practice-website", label: "A private practice website, rebuilt on its own domain" },
    faqs: [
      { q: "Do you have an office on the Sunshine Coast?", a: "No. We are based in Brisbane and travel up for the on-site work. Between visits we work inside your systems." },
      { q: "Does it work with our practice management software?", a: "We connect to what you already use where it offers a way in. If your software has no way in, we tell you what is possible before building anything." },
      { q: "Where does patient information go?", a: "It stays in your own practice software and accounts. We work within the Australian Privacy Principles and do not copy health information anywhere it does not need to be. Check your own obligations with your adviser." },
      { q: "We are out in the hinterland. Will you still come?", a: "Yes. We travel across South East Queensland, and the on-site day happens where your business is." },
    ],
  },
  {
    slug: "ipswich",
    metaTitle: "AI and automation for Ipswich businesses",
    description:
      "Automation and AI for Ipswich trades, workshops and transport businesses: timesheets, job costing, quotes and invoices connected. We come to you from Brisbane.",
    title: "Ipswich businesses.",
    dim: "Crews, yards and workshops.",
    lede: "West of Brisbane, Ipswich is a city of trades, workshops, transport yards and fast-growing suburbs. We spend a day on site with you, then connect the paperwork that follows the work.",
    summary: "Trades, workshops and transport businesses, where the work happens away from a desk and the admin follows it home.",
    sections: [
      {
        h: "What Ipswich runs on",
        p: [
          "Ipswich has a long industrial history, and it shows in the business mix today: manufacturing, engineering workshops, and transport and logistics yards along the motorway corridors. RAAF Base Amberley is a major presence in the city. New suburbs in the Ripley Valley and around Springfield keep builders and trades busy with homes, fit-outs and maintenance.",
          "These are businesses where the work happens away from a desk: on the floor, on the road or on site. The admin still has to be done, usually by the owner or one person in the office, and usually after hours.",
        ],
      },
      {
        h: "Where we expect to help most",
        p: [
          "Trades and building: missed calls answered, quotes sent the same day, and timesheets from the phone matched to each job for payroll and job costing. Workshops and transport businesses fall outside our four main industries, but the patterns are familiar: orders, job cards, dispatch and invoices, with the same details typed in two or three times.",
          "These businesses are often a strong fit for a business operating system, because the information already exists. It just lives in too many places, and the owner is the one holding it together.",
        ],
      },
      {
        h: "Working on site in Ipswich",
        p: [
          "We are based in Brisbane and travel out to you; we do not have an Ipswich office. A day on site here usually means time on the floor or in the yard as well as in the office, because that is where the hours go. We come back for launch, and between visits we work inside your systems on your own accounts.",
        ],
      },
    ],
    fit: [
      { industry: "trades", why: "Timesheets, job costing, quotes and invoices for crews across new estates." },
      { industry: "professional-services", why: "Local accountants and bookkeepers chasing documents and debtors." },
    ],
    examples: ["phone-timesheets-payroll-ready", "job-done-invoice-and-review"],
    service: "business-operating-system",
    proof: { href: "/work/sitewise", label: "SiteWise, built for one concreting business and not for sale" },
    faqs: [
      { q: "Do you have an office in Ipswich?", a: "No. We are based in Brisbane and travel to Ipswich for the on-site work, and back again for launch." },
      { q: "We are a workshop, not one of your four industries. Can you help?", a: "Often, yes. Workshops, manufacturers and transport businesses share the same patterns: jobs, people, hours and invoices. On the first call we will tell you honestly whether it is a fit." },
      { q: "Our crew are not big on apps. Will they use it?", a: "We build around how they already work, often just a tap on and off or a reply to a text. We are with your team when it goes live, and we change what does not work for them." },
      { q: "Can it show labour cost per job?", a: "Yes, if hours are recorded against jobs. Approved hours are matched to each job, so you can see what it really cost in labour alongside what you quoted." },
    ],
  },
  {
    slug: "logan",
    metaTitle: "AI and automation for Logan businesses",
    description:
      "Automation and AI for Logan trades, family businesses and local services: calls answered, quotes out fast, invoices chased. A Brisbane team, on site with you.",
    title: "Logan businesses.",
    dim: "Owner-run and hands-on.",
    lede: "Between Brisbane and the Gold Coast, Logan is full of businesses where the owner does the work and the paperwork. We come to you, spend a day learning how it runs, and build what takes the admin off your plate.",
    summary: "Owner-run trades, family businesses and industrial firms, where the person on the tools is also the person doing the quotes.",
    sections: [
      {
        h: "What Logan runs on",
        p: [
          "Logan has a large base of small, owner-operated businesses: trades working across the south side, service businesses, and family firms that have been around for years. Industrial areas such as Crestmead and Loganholme hold manufacturing, wholesale and transport businesses, with easy access to the Pacific and Logan motorways. Growth areas such as Yarrabilba and Flagstone bring new homes, and with them steady work for builders and trades.",
          "In businesses like these, the owner is usually the person on the tools and also the person doing the quotes, the invoices and the follow-ups. That means the admin happens at night, or not at all.",
        ],
      },
      {
        h: "Where we expect to help most",
        p: [
          "Trades first: calls answered while you work, quotes drafted from site photos and notes, invoices sent the moment the job is done and chased politely if they go overdue. For small industrial and wholesale businesses, orders, job cards and invoicing connected so the office is not re-typing what the floor already knows. For local clinics and service businesses, bookings and reminders that run on their own.",
        ],
      },
      {
        h: "Working on site in Logan",
        p: [
          "We are based in Brisbane and come to you; we do not have a Logan office. It is a short trip, so the on-site day can be wherever the work happens: your office, your yard or a job site. If you run the business from home and the ute, that is where we will sit.",
          "Between visits we work inside your systems on your own accounts, and the first system goes live with you there, not handed over by email.",
        ],
      },
    ],
    fit: [
      { industry: "trades", why: "Sole traders and small crews doing the work and the paperwork." },
      { industry: "clinics-allied-health", why: "Bookings and reminders for local practices that run lean." },
    ],
    examples: ["site-photos-same-day-quote", "overdue-invoice-polite-chase"],
    service: "automations",
    proof: { href: "/work/quote-generator", label: "The automatic quote generator build" },
    faqs: [
      { q: "I am a sole trader working from home. Is this for me?", a: "It can be. Sole traders often feel the admin most. On the first call we will ask how your week runs and tell you plainly whether there is enough to build." },
      { q: "Do you have an office in Logan?", a: "No. We are based in Brisbane and travel to Logan for the on-site work. Everything else happens inside your systems, on your accounts." },
      { q: "Can it work with how I already quote?", a: "Yes. We start from your current price list and quote format, whether that is an app, a spreadsheet or a template, and build around it." },
      { q: "Will I lose control of what goes to customers?", a: "No. You decide what sends on its own and what waits for your approval, and you can change that at any time." },
    ],
  },
  {
    slug: "moreton-bay",
    metaTitle: "AI and automation for Moreton Bay businesses",
    description:
      "Automation and AI for Moreton Bay trades, clinics and local services, from Redcliffe to Caboolture. A Brisbane team that works on site, on your accounts.",
    title: "Moreton Bay businesses.",
    dim: "Growing with the suburbs.",
    lede: "North of Brisbane, from Redcliffe and Strathpine to North Lakes and Caboolture, new homes and new families keep local businesses busy. We come up for a day on site, then build systems that keep up with the growth.",
    summary: "Fast-growing suburbs to the north, with trades on new estates and clinics and services setting up to serve them.",
    sections: [
      {
        h: "What Moreton Bay runs on",
        p: [
          "Moreton Bay has grown quickly, with new estates around Caboolture and Morayfield and established centres at Redcliffe, Strathpine and North Lakes. Growth like that runs on builders and trades: new homes, landscaping, pools, fit-outs and the maintenance that follows. Each new suburb also needs its own clinics, cafes and local services, many of them young businesses still working out how they run.",
          "A business that grows quickly often keeps running on whatever was set up in its first year: a phone, a spreadsheet and the owner's memory. It works until the volume doubles, and then it does not.",
        ],
      },
      {
        h: "Where we expect to help most",
        p: [
          "Trades working the new estates: missed calls answered, jobs booked into your real diary, and quotes that go out before the customer rings someone else. Clinics and allied health in the growing centres: intake, reminders, recalls and after-hours answers inside your practice software. And for any business that has outgrown its spreadsheet, a business operating system that puts jobs, bookings and money on one screen before the next stage of growth.",
        ],
      },
      {
        h: "Working on site in Moreton Bay",
        p: [
          "We are based in Brisbane and travel north to you; we do not have a Moreton Bay office. Day one is on site with your team. Then we build inside your systems, on your own accounts, and come back for launch.",
          "Because everything is built in stages, starting with the three jobs that take the most hours, the next piece can be added as you grow. After launch we stay on call and keep building.",
        ],
      },
    ],
    fit: [
      { industry: "trades", why: "Builders and trades keeping up with work on the new estates." },
      { industry: "clinics-allied-health", why: "Practices in the growing centres filling their books and answering after hours." },
      { industry: "venues-hospitality", why: "New cafes and venues setting up bookings and rosters properly from the start." },
    ],
    examples: ["missed-call-booked-job", "after-hours-enquiry-answered"],
    service: "business-operating-system",
    proof: { href: "/work/sitewise", label: "SiteWise, built for one concreting business and not for sale" },
    faqs: [
      { q: "Do you have an office in Moreton Bay?", a: "No. We are based in Brisbane and travel north for the on-site work, from Redcliffe to Caboolture and everywhere in between." },
      { q: "We are a new business. Is it too early?", a: "Sometimes it is the best time, because it is easier to set up good systems before habits form. Sometimes it is too early, and we will tell you that on the first call." },
      { q: "Can it grow with us?", a: "Yes. Everything is built on your own accounts and in stages, so the next piece can be added when you need it, without starting again." },
    ],
  },
];

export const locationBySlug = (slug: string) => LOCATION_PAGES.find((l) => l.slug === slug);
