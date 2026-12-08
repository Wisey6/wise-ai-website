import type { IndustrySlug, ServiceSlug } from "./examples";

export type Industry = {
  slug: IndustrySlug;
  metaTitle: string;
  description: string;
  title: string;
  dim: string;
  lede: string;
  /** One line for the overview page. */
  summary: string;
  week: { line: string; aside: string }[];
  lookFor: string[];
  lookForNote: string;
  examples: [string, string, string];
  builds: { service: ServiceSlug; title: string; text: string }[];
  proof: { href: string; kicker: string; title: string; text: string; points: string[]; note: string; cta: string };
  faqs: { q: string; a: string }[];
  schemaName: string;
};

const COST = "It depends on what we build, and the scope and price are agreed with you before any work starts. The first 15 minute call costs nothing.";

export const INDUSTRY_PAGES: Industry[] = [
  {
    slug: "trades",
    metaTitle: "AI and automation for tradies in Brisbane",
    description:
      "AI and automation for Brisbane plumbers, electricians, builders and concreters: missed calls answered, quotes sent same day, timesheets and invoices handled.",
    title: "Your phone rings on the tools.",
    dim: "We build what answers it.",
    lede: "For plumbers, electricians, builders and concreters across Brisbane and South East Queensland. We spend a day with you and your crew, then build the automations and AI that take the calls, quotes, timesheets and invoices off your evenings.",
    summary: "Missed calls answered, quotes out the same day, timesheets and invoices that do not wait for Sunday night.",
    week: [
      { line: "The phone rings while you are under a house.", aside: "By the time you call back, they have rung someone else." },
      { line: "Quotes get written at night.", aside: "Measured on Tuesday, sent on Sunday, if you remember." },
      { line: "Timesheets arrive on paper, by text, or not at all.", aside: "Monday morning goes on working out who was where." },
      { line: "Invoices wait until the job is long finished.", aside: "And chasing them is a job nobody wants." },
      { line: "The job details live in your head and your messages.", aside: "So every question comes back to you." },
    ],
    lookFor: [
      "Details typed in twice: from a text into the job app, then again into the invoice.",
      "Calls missed during the hours you are on the tools, and what happens to them.",
      "Quotes that sit as notes in the ute for days before they go out.",
      "Hours spent each week matching timesheets to jobs for payroll.",
    ],
    lookForNote: "We pick the three that eat the most hours and build those first, on your own accounts.",
    examples: ["missed-call-booked-job", "site-photos-same-day-quote", "job-done-invoice-and-review"],
    builds: [
      { service: "ai-agents", title: "A receptionist for the hours you are on the tools", text: "Missed calls texted back, enquiries answered from your service list and area, and jobs booked into your real diary." },
      { service: "automations", title: "Quotes, invoices and chasing", text: "Quotes drafted from site notes, invoices sent when the job is marked done, overdue ones chased politely, reviews asked for once paid." },
      { service: "business-operating-system", title: "Jobs, crews and money on one screen", text: "Jobs, crews, timesheets, quotes and invoices connected, so you see the week at a glance and can ask it questions." },
    ],
    proof: {
      href: "/work/sitewise",
      kicker: "Real build · concreting",
      title: "SiteWise",
      text: "Project and crew management built for one concreting business, around how its crews already work: jobs, pours, crews, timesheets, quotes, client records and documents in one place.",
      points: ["Jobs, pours and crews planned in one place", "Timesheets from the phone, approved in a tap", "Quotes and client records tied to each job", "An assistant the owner can simply ask"],
      note: "Built for one business, not for sale. SiteWise is an example of what working this way produces, not a product we sell off the shelf.",
      cta: "See how SiteWise was built",
    },
    faqs: [
      { q: "Do I have to change job management apps?", a: "Usually not. We start with what you already run on, whether that is ServiceM8, Tradify, a spreadsheet or a whiteboard, and connect to it. If something is genuinely holding you back we will say so, but the decision is yours." },
      { q: "Will the AI talk to my customers without me knowing?", a: "Only in the ways you agree to on day one. A common start is texting back missed calls and booking routine jobs, with anything urgent or unusual sent straight to your phone. You can read every conversation." },
      { q: "Can it quote jobs for me?", a: "It can draft quotes from your notes, photos and price list, in your format. You check and approve before anything goes to a customer. The pricing judgement stays with you." },
      { q: "Do you work with plumbers and electricians, or just builders?", a: "Any trade that runs on calls, quotes, jobs and invoices: plumbers, electricians, builders, concreters, landscapers, cleaners and more. The specifics come from a day with you and your crew." },
      { q: "I am a sole trader. Is this worth it for me?", a: "Sole traders often feel the admin most, because you are the one on the tools and the one doing the paperwork. On the first call we will tell you honestly whether there is enough to justify a build." },
      { q: "What does it cost?", a: COST },
    ],
    schemaName: "AI and automation for trades businesses",
  },
  {
    slug: "venues-hospitality",
    metaTitle: "Automation for cafes, venues and hospitality",
    description:
      "Booking, deposit, roster and takings automation for cafes, restaurants and entertainment venues in South East Queensland, built around the systems you use.",
    title: "Run the floor.",
    dim: "Let the system run the back office.",
    lede: "For cafes, restaurants, bars and family entertainment venues. We spend a day in your venue, then connect bookings, deposits, rosters and the end-of-day numbers so they stop landing on you.",
    summary: "Party enquiries turned into paid deposits, roster gaps filled, and takings reconciled before you wake up.",
    week: [
      { line: "Party and function enquiries arrive at 9pm on Instagram.", aside: "They get answered tomorrow, if someone remembers." },
      { line: "Someone calls in sick at 7am.", aside: "And you are the one ringing around." },
      { line: "Close-up takes longer than it should.", aside: "Counting the till, adding card totals, typing it into a spreadsheet." },
      { line: "Deposits, final numbers and dietaries live in three places.", aside: "Messages, the booking system and a note by the kitchen." },
      { line: "You cannot see how the week went until the bookkeeper does.", aside: "By then it is the next week." },
    ],
    lookFor: [
      "Bookings and deposits handled by hand, one message at a time.",
      "Numbers re-typed between the point of sale, the booking system and the books.",
      "Rostering done by memory and text message, with pay rules held somewhere else.",
      "Questions staff answer over and over: hours, prices, packages, parking.",
    ],
    lookForNote: "We start with the lowest-risk, highest-value piece, and build the rest around it.",
    examples: ["party-enquiry-paid-deposit", "roster-gap-shift-filled", "end-of-day-takings-reconciled"],
    builds: [
      { service: "ai-agents", title: "Enquiries and bookings, answered at night", text: "An assistant on your website and social inbox that answers from your real packages and availability, and takes the booking and deposit." },
      { service: "automations", title: "Rosters, reminders and deposits", text: "Shift gaps offered to the right people, booking reminders and final numbers requested on their own, deposits and balances tracked." },
      { service: "business-operating-system", title: "The whole venue on one screen", text: "Bookings, leagues, rosters and takings connected into one live view you can check from home and ask questions of." },
    ],
    proof: {
      href: "/work/venue-operating-system",
      kicker: "Real case study · family entertainment venue",
      title: "A venue operating system",
      text: "A family entertainment venue in regional Queensland (bowling, arcade, cafe, parties and leagues), run hands-on by its two owners. We ran an on-site audit, then connected its systems into one, lowest-risk work first.",
      points: [
        "League attendance and payments in one current view",
        "Party and group bookings with the venue's own checkout",
        "An assisted roster draft, with the existing rostering system kept as the record for pay",
        "Booking reminders, data entry and simple reporting",
      ],
      note: "The client stays anonymous. Every module runs on the venue's own accounts.",
      cta: "Read the venue case study",
    },
    faqs: [
      { q: "Will it work with our booking system and point of sale?", a: "We start with what you already use and connect to it where it allows. Where a system has no way in, we find the simplest workaround and explain the trade-off before building anything." },
      { q: "Can it handle pay rates and award rules for rosters?", a: "We keep your existing rostering and payroll system as the record for pay and award rules. What we build drafts rosters and fills gaps; it does not replace the system that calculates pay. We do not give workplace or legal advice." },
      { q: "Can guests book parties and functions themselves, deposit included?", a: "Yes, and it makes a good first build: a booking form or assistant that checks real availability, takes the deposit through your own checkout and passes the details to the floor and the kitchen." },
      { q: "What happens when the assistant does not know an answer?", a: "It says so, takes the guest's details and passes the question to your team. It only answers from information you have approved, such as hours, packages and prices." },
      { q: "We are a single cafe, not a big venue. Is this for us?", a: "It can be. Smaller venues often start with one thing, such as enquiries answered after hours or takings reconciled each night. If it is not worth building, we will tell you on the first call." },
      { q: "What does it cost?", a: COST },
    ],
    schemaName: "Automation and AI for venues and hospitality businesses",
  },
  {
    slug: "clinics-allied-health",
    metaTitle: "Clinic booking and reminder automation, Brisbane",
    description:
      "Booking, intake, reminder, recall and waitlist automation for physio, dental, chiro and psychology clinics in Brisbane. Patient data stays in your systems.",
    title: "Fewer gaps in the book.",
    dim: "Less typing at the front desk.",
    lede: "For physio, dental, chiro, psychology and other allied health practices. We spend a day at your front desk, then build the reminders, intake, recalls and after-hours answers around the practice software you already use.",
    summary: "Intake done before the first visit, cancellations refilled from the waitlist, recalls that go out on their own.",
    week: [
      { line: "Reception is on the phone while the waiting room fills up.", aside: "Someone is always waiting: on hold or at the desk." },
      { line: "Cancellations leave gaps nobody has time to fill.", aside: "The waitlist is a sticky note." },
      { line: "New patients fill in clipboards.", aside: "Then someone types it all up again." },
      { line: "Recalls slip.", aside: "Patients due for a review drift away unless someone remembers to call." },
      { line: "Enquiries arrive after hours.", aside: "And wait until the morning rush." },
    ],
    lookFor: [
      "Forms typed from paper into the practice software.",
      "Cancellations that could have gone to someone on the waitlist.",
      "Recall lists kept outside the practice software, or not kept at all.",
      "The same questions answered by phone all day: referrals, fees, parking, health funds.",
    ],
    lookForNote:
      "Patient information stays in your own practice software. We work within the Australian Privacy Principles and design each build so health information is not copied anywhere it does not need to be.",
    examples: ["new-patient-intake-before-arrival", "cancellation-refilled-from-waitlist", "after-hours-enquiry-answered"],
    builds: [
      { service: "automations", title: "Reminders, intake and recalls", text: "Intake forms before the first visit, reminders patients can reply to, recalls sent when they are due, and cancellations offered to the waitlist." },
      { service: "ai-agents", title: "Answers after hours, and during the rush", text: "An assistant that answers from your own information, offers real appointment times and hands anything clinical to a practitioner." },
      { service: "business-operating-system", title: "The practice at a glance", text: "Bookings, gaps, recalls and new patients on one screen, so you can see the week without running reports." },
    ],
    proof: {
      href: "/work/practice-website",
      kicker: "Real build · private practice",
      title: "A private practice website",
      text: "We coordinated a new website for a private practice and moved it off the subscription website builders it was paying for every month. It now pays only for its domain and hosting.",
      points: ["Off monthly website-builder subscriptions", "Secure new-client sign-up built into the site", "Calm, credible design on any device", "Live on the practice's own domain"],
      note: "The client stays anonymous. The site runs on the practice's own accounts.",
      cta: "See the practice website build",
    },
    faqs: [
      { q: "Where is patient information stored?", a: "In your own practice management system and accounts. We design each build so health information is not copied anywhere it does not need to be, and we work within the Australian Privacy Principles. Your privacy obligations stay with your practice, so check anything specific with your own adviser." },
      { q: "Does it work with Cliniko or our practice software?", a: "We connect to what you already use where it offers a way in, and Cliniko is one widely used example. If your software has no way in, we tell you what is possible before building anything." },
      { q: "Will the assistant give clinical advice?", a: "No. It answers practical questions from information you approve, such as hours, fees, referrals and parking, and passes anything clinical to a practitioner." },
      { q: "Can patients reply to a reminder to cancel or rebook?", a: "Yes. A reply frees the slot, follows your cancellation policy, and can offer the time to patients on your waitlist." },
      { q: "We are a small practice with one receptionist. Is it worth it?", a: "Small practices often feel it most, because one person is answering the phone, greeting patients and doing the admin at once. On the first call we will tell you honestly whether there is enough to build." },
      { q: "What does it cost?", a: COST },
    ],
    schemaName: "Booking, reminder and intake automation for clinics and allied health",
  },
  {
    slug: "professional-services",
    metaTitle: "AI for accountants, law firms and real estate",
    description:
      "AI and automation for Brisbane accountants, law firms, real estate agencies and consultancies: enquiries qualified, documents chased, follow-ups drafted.",
    title: "More time on client work.",
    dim: "Less on the inbox.",
    lede: "For accountants, bookkeepers, law firms, real estate agencies and consultancies. We spend a day with your team, then build what handles enquiries, documents, meeting follow-ups and overdue invoices, inside the tools you already use.",
    summary: "Enquiries qualified and booked, documents chased until they arrive, and meetings turned into tasks and follow-ups.",
    week: [
      { line: "Enquiries wait in a shared inbox.", aside: "The good ones go to whoever happened to answer first." },
      { line: "Clients do not send what you need.", aside: "So someone emails, then emails again." },
      { line: "Every meeting means an hour of write-up.", aside: "Notes, tasks and a follow-up email, after hours." },
      { line: "Invoices go overdue quietly.", aside: "Chasing them feels awkward, so it waits." },
      { line: "Information is spread across email, drives and the practice software.", aside: "Finding the latest version takes longer than reading it." },
    ],
    lookFor: [
      "Enquiries not answered the same day, and no record of which turned into work.",
      "Staff time spent requesting and filing documents by hand.",
      "Meeting notes and actions that live in one person's notebook.",
      "Debtors chased inconsistently, depending on who has time that week.",
    ],
    lookForNote: "Anything that needs professional judgement, such as advice, fees or conflict checks, stays with your people. We build around it.",
    examples: ["enquiry-qualified-and-booked", "documents-chased-until-received", "meeting-notes-tasks-follow-up"],
    builds: [
      { service: "ai-agents", title: "A first response, every time", text: "An assistant that answers website enquiries, asks your qualifying questions and books a meeting, with a summary in your CRM." },
      { service: "automations", title: "Documents, follow-ups and debtors", text: "Document requests chased until complete, meeting notes turned into tasks and drafts, overdue invoices chased politely on a schedule you set." },
      { service: "business-operating-system", title: "Work in progress on one screen", text: "Enquiries, jobs, outstanding documents and debtors connected into one view you can ask questions of." },
    ],
    proof: {
      href: "/work/quote-generator",
      kicker: "Real build · quote generator",
      title: "An automatic quote generator",
      text: "An embeddable calculator that gives visitors an instant, itemised estimate as they answer a few questions, then captures them as a priced lead. The quote is recomputed and emailed on the server, so the numbers cannot be gamed.",
      points: ["Instant itemised estimate as visitors answer", "Captures the visitor as a priced lead", "Emails the lead straight to the business", "Reusable: configuration, not new code"],
      note: "The client stays anonymous. It runs on the business's own accounts.",
      cta: "See the quote generator build",
    },
    faqs: [
      { q: "Is client information safe?", a: "Everything is built on your own accounts, and client data stays in the systems you already use. Access is limited to the people who need it, and we explain where each piece of information goes before anything is switched on." },
      { q: "Will it send things to clients without anyone checking?", a: "Only what you agree to. Most firms keep a person approving anything client-facing that is not routine, such as advice, fees or engagement terms. Reminders and acknowledgements can go on their own." },
      { q: "Does it work with Xero, MYOB or our practice software?", a: "We start with what you use. Tools such as Xero, MYOB, Google Workspace and Microsoft 365 can usually be connected, and we confirm yours before building. If a system has no way in, we tell you before building." },
      { q: "Is this for law firms and real estate as well as accountants?", a: "Yes, and for bookkeepers and consultancies. The common thread is enquiries, documents, meetings and invoices. Conflict checks, advice and anything that needs professional judgement stay with your people." },
      { q: "Can it write up our meetings?", a: "It can turn a meeting into notes, tasks and a draft follow-up, with the client's agreement to record. A person reviews it before anything is sent or filed as final." },
      { q: "What does it cost?", a: COST },
    ],
    schemaName: "AI and automation for accountants, law firms and professional services",
  },
];

export const industryBySlug = (slug: string) => INDUSTRY_PAGES.find((i) => i.slug === slug);
