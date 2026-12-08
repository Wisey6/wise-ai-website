import { SERVICES } from "@/lib/site";

type Slug = (typeof SERVICES)[number]["slug"];

export type ServicePage = {
  slug: Slug;
  name: string;
  /** Page <title>, under 60 characters before the " | Wise AI" suffix. */
  metaTitle: string;
  /** Meta description, 140 to 160 characters. */
  metaDescription: string;
  title: string;
  dim: string;
  lede: string;
  /** What it is, in one plain paragraph. */
  what: string;
  /** Everyday problems it removes. */
  problems: { title: string; text: string }[];
  /** What we build (4 to 6). */
  builds: { title: string; text: string }[];
  /** A labelled, invented worked example. */
  example: { business: string; intro: string; steps: { label: string; text: string }[]; note: string };
  /** What the owner keeps. */
  keeps: string[];
  faqs: { q: string; a: string }[];
  industries: [string, string];
  proof: { href: string; kicker: string; title: string; text: string; more: string };
  demo?: boolean;
};

const nameOf = (slug: Slug) => SERVICES.find((s) => s.slug === slug)!.name;

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "content-and-campaigns",
    name: nameOf("content-and-campaigns"),
    metaTitle: "Content and ad campaigns, Brisbane",
    metaDescription:
      "Content and ad campaigns for Brisbane businesses, built from your real work, values and customers. Real strategy and visuals, not generic AI-looking ads.",
    title: "Marketing that sounds like you,",
    dim: "not like everyone else.",
    lede: "We spend time inside your business before we make anything. Then we build the ad strategy, the content and the campaigns from what is actually true about you: your work, your people and what you stand for.",
    what:
      "Most small business marketing looks the same because it is made the same way: a template, a stock photo and a caption written by someone who has never met the owner. We work the other way round. We start on site, learn what your best customers value and why they chose you, and build the strategy from that. The content comes from your real business, and each campaign is built to bring in the kind of work you want more of. Then we keep it current, so it changes as your business does.",
    problems: [
      { title: "Ads that look like everyone else's", text: "The same stock photos and the same lines as the business down the road, so nobody remembers which one was yours." },
      { title: "Content that looks machine-made", text: "Glossy, generic images and captions that customers scroll straight past because nothing in them is real." },
      { title: "Posting with no plan", text: "A burst of posts when things are quiet, then nothing for a month when the work picks up." },
      { title: "Spending without knowing what worked", text: "Money goes into boosted posts and ads, and nobody can say which enquiries came from them." },
      { title: "Enquiries that go cold", text: "A campaign brings people in, then they wait two days for a reply and book someone else." },
      { title: "A brand that does not match the business", text: "The website, the socials and the van all say something slightly different, and none of it sounds like you." },
    ],
    builds: [
      { title: "Ad strategy", text: "Who you want more of, what to say to them and where to say it, written down in plain words before anything is made." },
      { title: "Content from your real business", text: "Your jobs, your team and your place, not stock images. Shaped by your values and how you actually talk." },
      { title: "Campaigns", text: "Built and run on the platforms your customers use, on your own ad accounts, with a budget you set." },
      { title: "A look and voice that stay consistent", text: "A short guide to how your business looks and sounds, so every post, ad and page matches." },
      { title: "Enquiries that land somewhere", text: "Every enquiry from a campaign goes straight into your system and gets an answer, so the ad spend is not wasted." },
      { title: "Plain reporting", text: "What ran, what it cost and what enquiries came from it. No vanity numbers." },
    ],
    example: {
      business: "A family-run landscaping business",
      intro: "For example, here is how a campaign can come together for a small trade business that wants more full garden builds and fewer one-off mowing jobs.",
      steps: [
        { label: "On site", text: "We spend a day with the crew, look at finished jobs and ask recent customers why they chose the business." },
        { label: "Strategy", text: "One page: who the campaign is for, the one thing to say, and where those customers spend their time." },
        { label: "Content", text: "Photos and short clips of real jobs and the real crew, with words in the owner's own voice." },
        { label: "Owner signs off", text: "Nothing goes out until the owner has seen it and agrees it sounds like them." },
        { label: "Campaign runs", text: "Ads run on the business's own ad account. Each enquiry lands in the job system and gets a reply straight away." },
        { label: "Review", text: "Each month we look at which enquiries turned into the right jobs, keep what worked and change what did not." },
      ],
      note: "An illustrative example with an invented business. Your strategy, content and channels are agreed with you on site.",
    },
    keeps: [
      "Campaigns run on <b>your own ad accounts</b>, so the history and the audience stay with you.",
      "You keep the <b>content and the brand guide</b> made for your business, as set out in our written agreement.",
      "<b>Nothing is published</b> without your sign-off.",
      "A plain record of <b>what ran, what it cost and what came from it</b>.",
    ],
    faqs: [
      { q: "Do you use AI to make the content?", a: "We use AI where it saves time behind the scenes, such as research, drafts and reporting. What your customers see is built from your real business, checked by a person and signed off by you." },
      { q: "Why does an engineering business do marketing?", a: "Because the two halves break each other when they are separate. An ad that brings enquiries nobody answers is wasted money. We build the campaign and the system that catches the enquiry as one job." },
      { q: "Do I need both avenues?", a: "No. Some businesses start with content and campaigns, some with the back end. On the first day on site we work out where the biggest gain is and start there." },
      { q: "Which platforms do you run campaigns on?", a: "The ones your customers actually use. We work that out with you on site and do not push a platform because it is the one we know." },
      { q: "Can you promise results?", a: "No, and be careful of anyone who does. We agree what a good enquiry looks like, report honestly on what came in, and change the campaign when the numbers say to." },
      { q: "What does it cost?", a: "It depends on the scope. We agree the scope and the price with you in writing before any work starts, and your ad budget is yours to set. The first 15 minute call is free." },
    ],
    industries: ["trades", "venues-hospitality"],
    proof: { href: "/how-we-work", kicker: "Method", title: "How we work", text: "The same four steps for every job: on site, map, ship, and stay on to keep it current.", more: "See the method" },
  },
  {
    slug: "automations",
    name: nameOf("automations"),
    metaTitle: "Business automation in Brisbane",
    metaDescription:
      "Business automation for Brisbane small businesses: invoice chasing, reminders, data entry and rosters handled automatically, built on your own accounts.",
    title: "The admin that repeats itself,",
    dim: "done for you.",
    lede: "Invoice chasing, reminders, re-typing the same job into three systems. We find the repetitive work in your week and build automations that do it, on the tools you already use.",
    what:
      "An automation is a set of steps your business already does by hand, now done by the computer: when one thing happens, the next things happen on their own. A job is marked complete, so the invoice goes out. An invoice goes overdue, so a polite reminder is sent. A booking comes in, so it lands in the calendar, the accounts and the customer list without anyone typing it twice. We wire these up between the tools you already run on, and we keep a person in charge of anything that matters.",
    problems: [
      { title: "Overdue invoices", text: "Someone has to notice the invoice is late, find the email address, write a reminder that does not sound cross, and do it again next week." },
      { title: "Double entry", text: "The same customer, job or booking typed into the job app, the accounts and a spreadsheet, and never quite matching." },
      { title: "Reminders nobody sent", text: "Appointment and booking reminders that only go out when someone remembers, so people forget to turn up." },
      { title: "Rosters and timesheets", text: "Hours copied from paper or a group chat into payroll, and shifts chased by text message every week." },
      { title: "Quotes that go quiet", text: "A quote goes out and nobody follows it up, because the follow-up lives in someone's head." },
      { title: "Reports built by hand", text: "Friday afternoon spent pulling numbers from four places to see how the week went." },
    ],
    builds: [
      { title: "Invoice and payment follow-up", text: "Reminders on a schedule you set, in your voice, that stop the moment the invoice is paid." },
      { title: "Booking and appointment reminders", text: "Confirmations and reminders by email or text, so fewer people forget to show up." },
      { title: "Data moved between your tools", text: "Bookings, jobs and customers copied across your booking, job, accounting and CRM tools so nothing is re-typed." },
      { title: "Quote follow-ups", text: "A nudge after a few days, and a note to you when a quote is accepted or goes cold." },
      { title: "Timesheets into payroll", text: "Hours captured once from the phone, checked by a person, then pushed to payroll." },
      { title: "A weekly summary", text: "A plain-English email on Monday morning: what came in, what is owed, what needs your call." },
    ],
    example: {
      business: "A plumbing business with two vans",
      intro: "For example, here is how invoice chasing can run for a small trade business once the job app and the accounting software are connected.",
      steps: [
        { label: "Job finished", text: "The plumber marks the job complete on their phone in the job app they already use." },
        { label: "Invoice drafted", text: "The invoice is drafted in the accounting software from the job details: customer, address, parts and hours. Nobody re-types it." },
        { label: "Office checks it", text: "The office manager sees it in a short list, checks the parts, and sends it with one click." },
        { label: "Seven days overdue", text: "A friendly reminder goes to the customer with the invoice and a pay-now link, written the way the business writes." },
        { label: "Fourteen days overdue", text: "A second, firmer reminder goes out, and the invoice is added to the owner's Monday list of people to call." },
        { label: "Paid", text: "The payment is matched in the accounts, the reminders stop, and the customer gets a thank-you receipt." },
      ],
      note: "An illustrative example with an invented business. Your steps, wording and timing are agreed with you on site.",
    },
    keeps: [
      "Every automation runs on <b>your own accounts</b>, not ours.",
      "You own the <b>logic and the code</b>, written down so another developer could pick it up.",
      "Your <b>data stays in your tools</b>. We do not copy it into a platform of ours.",
      "A plain list of <b>what runs, when, and how to switch it off</b>.",
    ],
    faqs: [
      { q: "Do I have to change the software I use?", a: "Usually not. We connect the tools you already run on, such as your job app, booking system and accounting software. If a tool cannot be connected at all, we tell you on site and suggest the smallest change that would work." },
      { q: "What if an automation sends the wrong thing?", a: "We start with work that is low risk and easy to check, and anything that sends money or a message that matters can wait for a person to approve it. Every automation is logged, so we can see what it did and why, and switch it off in one place." },
      { q: "How long does the first automation take?", a: "The first system goes live within the first ten days, on your own accounts, while we are still working with your team. Larger pieces are built in stages after that." },
      { q: "Who looks after it once it is running?", a: "We do. We stay on call after launch, fix what breaks, and adjust it as your business changes. You can also have another developer take it over, because it is yours." },
      { q: "What kinds of businesses is this for?", a: "Any business with repetitive, predictable admin in its week. We mostly work with trades, venues, clinics and professional services across Brisbane and South East Queensland." },
      { q: "What does it cost?", a: "It depends on the scope. We agree the scope and the price with you in writing before any work starts. The first 15 minute call is free." },
    ],
    industries: ["trades", "professional-services"],
    proof: { href: "/examples", kicker: "Walk-throughs", title: "See more examples", text: "Short step-by-step examples by industry: a missed call becomes a booked job, an overdue invoice becomes a paid one.", more: "Browse examples" },
  },
  {
    slug: "ai-agents",
    name: nameOf("ai-agents"),
    metaTitle: "AI agents and AI receptionists, Brisbane",
    metaDescription:
      "AI agents for Brisbane small business: an AI receptionist that answers enquiries, takes bookings and follows up 24/7 on your accounts, with a person in charge.",
    title: "An assistant that answers at 9pm,",
    dim: "and books the job.",
    lede: "We build AI agents that answer enquiries, take bookings and follow up, day and night. They work inside your own tools, on your own accounts, and hand over to a person when it matters.",
    what:
      "Think of an AI agent as a team member that lives inside your software. It reads your enquiries, bookings, emails and records, makes decisions within rules you set, and does the repetitive work day and night. It is not a chatbot bolted onto the side of your website: it is wired into the tools you already use, so the booking is actually made and the follow-up actually sent. Some people call this an AI receptionist. It runs in the cloud on your own accounts, so it keeps working when the shop is shut, and it escalates to a person whenever something needs a human.",
    problems: [
      { title: "Missed calls", text: "The phone rings while you are on the tools or with a client. The caller hangs up and rings the next business on the list." },
      { title: "After-hours enquiries", text: "Website and message enquiries sit unanswered overnight, and the warmest leads go cold by morning." },
      { title: "Phone tag over bookings", text: "Three calls and two texts to find a time that suits, then another call to confirm it." },
      { title: "No-shows", text: "Bookings forgotten because nobody had time to send the reminder." },
      { title: "The same ten questions", text: "Opening hours, prices, parking, what to bring: answered again and again by whoever is free." },
      { title: "Follow-ups that never happen", text: "Quotes, reviews and rebookings that should have been chased after hours, and were not." },
    ],
    builds: [
      { title: "Answer and qualify enquiries", text: "Replies to website, email and message enquiries straight away, answers the common questions, and captures the details of every real lead." },
      { title: "Take bookings and send reminders", text: "Books into your real calendar, confirms, and sends reminders so fewer people forget to turn up." },
      { title: "Missed-call text back", text: "When a call is missed, the caller gets a text straight away offering a time or a call back, so the job is not lost to the next business." },
      { title: "Follow up, every time", text: "Chases quotes, leads and reviews on a schedule you set, in your voice." },
      { title: "Quote, invoice and chase payment", text: "Builds an estimate from a few answers, sends the quote or invoice, and follows up on what is unpaid, with your sign-off where you want it." },
      { title: "Report back to you", text: "A plain-English brief on what happened, what needs your call, and where the money is." },
    ],
    example: {
      business: "A physiotherapy clinic",
      intro: "For example, here is how an agent can handle an after-hours enquiry for a small clinic, using the clinic's own booking system.",
      steps: [
        { label: "9:40pm, an enquiry", text: "Someone messages through the website: their knee is sore after a run and they would like to see someone this week." },
        { label: "Answers and asks", text: "The agent replies straight away, explains the initial consult, and asks the few questions the clinic always asks before booking. It gives no clinical advice." },
        { label: "Finds a time", text: "It checks the clinic's real booking calendar and offers two times with the right practitioner." },
        { label: "Books and confirms", text: "The person picks Thursday at 8am. The booking is made in the clinic's system and a confirmation goes out with the address and what to bring." },
        { label: "Hands over", text: "Anything it is unsure about, such as a question about a claim or a complaint, goes to the front desk to answer in the morning, with the conversation attached." },
        { label: "Reminds", text: "The day before, a reminder goes out with an easy way to reschedule, so a no-show becomes a freed-up slot." },
      ],
      note: "An illustrative example with an invented clinic. Patient information stays in the clinic's own systems, and we work within the Australian Privacy Principles.",
    },
    keeps: [
      "The agent runs on <b>your own accounts</b>. You are not locked into a platform of ours.",
      "You own the <b>instructions, rules and code</b> that shape how it behaves.",
      "Every conversation is <b>logged in your system</b>, so you can read exactly what was said.",
      "You decide what it may do alone and what <b>waits for a person</b>.",
    ],
    faqs: [
      { q: "Will the AI make mistakes with my customers?", a: "It can, which is why we design for it. The agent works from your real information and rules, answers only what it has been set up to answer, and hands anything else to a person. Anything that sends money, makes a promise or would be costly to get wrong waits for a person to approve it. Every conversation is logged so you can check what was said." },
      { q: "Is this the same as a chatbot on my website?", a: "No. A chatbot talks. An agent is connected to your tools, so it can actually check the calendar, make the booking, send the reminder and update the customer record." },
      { q: "Does it answer phone calls?", a: "We usually start with the text side: website, email and message enquiries, plus a text back when a call is missed. Whether a voice assistant suits your business is something we work out on site, because it depends on your callers and your phone setup." },
      { q: "Can it work with my booking system?", a: "If your booking system can be connected, the agent books straight into it. If it cannot, we tell you on site and suggest the smallest change that would work." },
      { q: "What happens when it does not know the answer?", a: "It says so, takes the details, and passes the conversation to the right person on your team, so the customer is never left hanging." },
      { q: "What about privacy?", a: "Customer information stays in your own systems and accounts. For clinics, patient information stays in the clinic's own systems and we work within the Australian Privacy Principles." },
      { q: "Can I try one first?", a: "Yes. The live demo on this site lets you chat with a sample assistant for an invented business. It shows the kind of conversation an agent can have; yours is built around your own business." },
    ],
    industries: ["clinics-allied-health", "trades"],
    proof: { href: "/examples", kicker: "Walk-throughs", title: "See more examples", text: "Step-by-step examples by industry: a missed call becomes a booked job, a party enquiry becomes a paid deposit.", more: "Browse examples" },
    demo: true,
  },
  {
    slug: "business-operating-system",
    name: nameOf("business-operating-system"),
    metaTitle: "Business operating system and dashboard",
    metaDescription:
      "A business operating system for small business: POS, bookings, accounts and roster in one live dashboard you can ask questions of. Built in Brisbane.",
    title: "Your whole business.",
    dim: "One screen.",
    lede: "We connect the tools you already run on (POS, bookings, accounts, rostering) into one live system, shaped around your business. Then you run it by asking.",
    what:
      "A business operating system is one live view of your whole business, built from the tools you already use. Every sale, booking, shift and payment flows into one place on its own, so the numbers finally match and nobody re-types anything. On top sits an assistant you can ask questions in plain English, and automations that spot problems and fix them when you approve. Nothing is ripped out: your existing tools stay, and they finally work together.",
    problems: [
      { title: "Five tabs, three numbers", text: "Takings in the POS, deposits in the accounts, bookings in another system, and none of them agree." },
      { title: "Rosters built on memory", text: "Working out who is free, who is under their hours and who can cover Saturday, by text message." },
      { title: "Spreadsheets that break", text: "The league sheet, the job sheet, the stock sheet: kept by one person and broken by another." },
      { title: "No idea how the week went", text: "Until someone spends an afternoon pulling it together, by which time the week is over." },
      { title: "Deposits that do not match", text: "A deposit paid but not matched to a booking, found weeks later when the customer asks." },
      { title: "Owners stuck in the day-to-day", text: "Because the only place everything comes together is the owner's head." },
    ],
    builds: [
      { title: "Your tools, connected", text: "POS, bookings, accounts, rostering, CRM and spreadsheets feeding one database you own. Nothing replaced." },
      { title: "One live screen", text: "Revenue against last week, bookings, deposits, roster gaps and every transaction, updating as it happens." },
      { title: "An assistant you can ask", text: "Ask it the way you would ask a manager, and get the answer from your own data, with the chart. Works with the AI you already use, or built right in." },
      { title: "Spot it, fix it", text: "It flags problems, such as an uncovered shift, suggests the fix, and carries it out when you approve." },
      { title: "Modules for your trade", text: "League attendance, party bookings, crew scheduling, job tracking: built around how your business actually runs." },
      { title: "Automations underneath", text: "Reminders, data entry and reporting running quietly, so the screen stays current without anyone feeding it." },
    ],
    example: {
      business: "A family entertainment venue on a Saturday",
      intro: "For example, here is how a business operating system can come together for a venue with bowling, an arcade, a cafe and parties. The data is invented.",
      steps: [
        { label: "Before", text: "Saturday, 2pm. Five tabs open: POS, bookings, accounts, the roster and a league spreadsheet. The same data re-typed by hand, and three different numbers for the same day." },
        { label: "Connect", text: "The existing tools stay. Every sale, booking and shift now flows into one place on its own." },
        { label: "One screen", text: "The whole venue, live: revenue against last Saturday, lanes in use, party deposits, roster gaps and every transaction as it happens." },
        { label: "Ask", text: "The owner asks: how did parties do this month compared with last? The answer comes from the venue's own data, with the chart." },
        { label: "Act", text: "It flags that Saturday 4pm to 9pm is one party host short, finds who is free and under their hours, and offers them the shift when the owner approves." },
        { label: "Done", text: "The roster is updated in the venue's rostering system and the confirmation is sent. Nothing re-typed." },
      ],
      note: "An illustrative example with invented data. A real venue we work with is described in the case study below.",
    },
    keeps: [
      "One database on <b>your own account</b>, with your data in it.",
      "The <b>code</b>, in a repository you own, so another developer could pick it up.",
      "Your <b>existing tools</b>, still working. We connect them rather than replace them.",
      "The <b>logins and admin access</b> to everything we set up.",
    ],
    faqs: [
      { q: "Do I need to replace my POS, booking or accounting software?", a: "No. We connect the tools you already run on. They stay the place your team works, and the operating system brings their data together." },
      { q: "Is this a software product I subscribe to?", a: "No. We are not selling software. We build the system around your business, on your own accounts, and you own it. There is no licence fee to us for using your own system." },
      { q: "How is this different from a dashboard tool?", a: "A dashboard tool shows charts from the data you feed it. We connect the data at the source, build the screens around the questions you actually ask, add an assistant you can talk to, and automate the fixes. And we stay to keep it running." },
      { q: "Can I use ChatGPT or Claude with it?", a: "Yes. The assistant can be built right in, or connected to the AI you already use, so you can ask questions of your own business data where you already work." },
      { q: "How long does it take?", a: "The first module goes live within about ten days. The full system is built in stages, highest-value and lowest-risk first, so your team is using something real early." },
      { q: "What if a tool cannot be connected?", a: "We find that out on site, before we build. Sometimes there is an export we can use, sometimes a small change of tool makes sense. We tell you plainly either way." },
      { q: "Who owns it?", a: "You do: the accounts, the database, the code and the logins. If we ever stopped working together, it keeps running and another developer can take it over." },
    ],
    industries: ["venues-hospitality", "trades"],
    proof: { href: "/work/venue-operating-system", kicker: "Case study", title: "A whole venue, connected into one system", text: "A family entertainment venue in regional Queensland: what we saw on site, what we connected, and what changed.", more: "Read the case study" },
  },
];

export const getService = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
