export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "how-it-works",
    title: "How it works",
    items: [
      { q: "What does Wise AI actually do?", a: "We work inside your business, learn how the work really gets done, then build the automations, AI agents and custom systems that fit it. Everything runs on your own accounts, and we stay on call after launch." },
      { q: "Do you work on site?", a: "Yes. The first day is always on site, beside the people who answer the phone, take the bookings and do the books. After that we come back as often as the work needs and handle the rest remotely." },
      { q: "How long until something is live?", a: "The first system goes live within the first ten days: day one on site, days two and three mapping the three jobs eating the most hours, days four to ten building and launching on your accounts." },
      { q: "Do I need to change the tools I use?", a: "Usually not. We connect the tools you already run on, such as your booking system, job app, POS and accounting software. If a tool cannot be connected, we tell you on site and suggest the smallest change that would work." },
      { q: "Where do we start?", a: "With a free 15 minute call. We ask how your week really runs and tell you plainly whether we can help. If we can, the next step is a day on site." },
    ],
  },
  {
    id: "ownership",
    title: "Ownership and data",
    items: [
      { q: "Who owns what you build?", a: "You do. The system runs on your accounts and logins, and the code written for your business is yours, as set out in our written agreement. If we ever stopped working together, the system keeps running and another developer can take it over." },
      { q: "Where is my data kept?", a: "In your own tools and in accounts you own, such as your own database. We do not copy your data into a platform of ours." },
      { q: "Who can see my business data?", a: "Your team, with access set per person, and us while we build and support the system. We treat everything we see in your systems as confidential." },
      { q: "What about patient or client privacy?", a: "Sensitive information stays in your own systems. For clinics, patient information stays in the clinic's own systems and we work within the Australian Privacy Principles. We do not give legal advice, so check anything specific with your adviser." },
    ],
  },
  {
    id: "software",
    title: "Software and SiteWise",
    items: [
      { q: "Is this a software product?", a: "No. We are not selling software or a licence. We build the system around your business, on your own accounts. Sometimes that is one automation, sometimes a whole app, and it is built for one business: yours." },
      { q: "Can I buy SiteWise?", a: "No. SiteWise is project and crew management we built for one concreting business, around how its crews already work: jobs, pours, crews, timesheets, quotes, client records, documents and an assistant the owner can ask. It is an example of what working this way produces, not a product we sell. If you want something like it, we would build yours around your business." },
      { q: "Why not just use off-the-shelf software?", a: "Sometimes you should, and we will say so. Off-the-shelf software asks you to change how you work to suit it. When the way you work is part of what makes the business good, it is often better to build around it." },
      { q: "Is there a monthly licence fee?", a: "Not to us for using your own system. You pay the providers of the accounts you own, such as your database and hosting, directly, and any ongoing work with us is agreed in writing." },
    ],
  },
  {
    id: "ai",
    title: "AI and accuracy",
    items: [
      { q: "Will AI make mistakes with my customers?", a: "It can, which is why we design for it. Agents work from your real information and rules, answer only what they are set up to answer, and hand anything else to a person. Anything that sends money, makes a promise or would be costly to get wrong waits for a person to approve it, and every conversation is logged." },
      { q: "What is an AI agent?", a: "A team member that lives inside your software. It reads enquiries, bookings and records, makes decisions within rules you set, and does the repetitive work day and night. Unlike a chatbot, it is wired into your tools, so the booking is actually made." },
      { q: "Can I try one?", a: "Yes. The live demo on this site lets you chat with a sample assistant for an invented business. Use a made-up name and phone number, not real personal details." },
      { q: "Which AI do you use?", a: "We build agents on Claude by default. The assistant in a business operating system can also connect to the AI you already use, such as ChatGPT or Claude." },
    ],
  },
  {
    id: "working-together",
    title: "Working together",
    items: [
      { q: "What happens after launch?", a: "We stay on call. We fix what breaks, check in each month, adjust the system as your business changes, and keep building the next piece in the order you choose." },
      { q: "How much of my team's time will it take?", a: "Not much. An hour with the owner on day one, a short session to agree priorities, and time beside the people doing the work while they work as normal." },
      { q: "Who will I be working with?", a: "Wise AI is a small team on purpose, led by founder Tyler Wise. The people you meet on day one are the people who build your system and answer the phone after it goes live." },
      { q: "When are you not the right fit?", a: "If you want an off-the-shelf app today, a strategy report instead of a working system, or a large team on a big product full-time. We will tell you on the first call." },
    ],
  },
  {
    id: "practicalities",
    title: "Practicalities",
    items: [
      { q: "What does it cost?", a: "It depends on the scope. We agree the scope and the price with you in writing before any work starts, so there are no surprises. The first 15 minute call is free." },
      { q: "What areas do you cover?", a: "We are based in Brisbane and travel across South East Queensland, including the Gold Coast, Sunshine Coast, Ipswich, Logan and Moreton Bay. For work further away, ask us on the call." },
      { q: "What kinds of businesses do you work with?", a: "Mostly trades, venues and hospitality, clinics and allied health, and professional services. If your week has repetitive, predictable work in it, there is likely a place to start." },
      { q: "How do I get in touch?", a: "Book a 15 minute call on this site, or email tyler@wise-ai.au." },
    ],
  },
];

export const ALL_FAQS: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);
