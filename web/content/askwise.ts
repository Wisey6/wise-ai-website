// "Ask Wise AI": the site-wide FAQ assistant (components/AskWise.tsx).
// Scripted on purpose: every answer below is written out, so it can only say what the site
// already says. No AI provider is called and nothing the visitor types leaves the browser.
// Answers come from content/faq.ts, content/work.ts and the founder's own notes. Do not add
// figures, prices or claims here that are not stated somewhere else on the site.

export type AskLink = { href: string; label: string };
export type AskAnswer = {
  id: string;
  /** Shown as a suggestion chip and used as the "related" label. */
  q: string;
  /** Words or phrases that point at this answer. Lower case. Longer phrases score higher. */
  keys: string[];
  a: string;
  links?: AskLink[];
  /** Ids of answers to offer as follow-up chips. */
  next?: string[];
};

export const ASK_GREETING =
  "Hi. I'm a working example of the assistant we build for businesses. Yours would carry your brand, know your business and live on your website or in your dashboard. Ask me anything about what Wise AI does.";

/** First chips the visitor sees. */
export const ASK_STARTERS = ["what", "sitewise", "chatbot", "cost"];

const BOOK: AskLink = { href: "/book", label: "Book a free 15 minute call" };

export const ASK_ANSWERS: AskAnswer[] = [
  {
    id: "what",
    q: "What does Wise AI do?",
    keys: ["what do you do", "what does wise ai do", "what is wise ai", "who are you", "services", "help my business", "forward deployed", "forward-deployed", "fde", "what can you build", "what do you build"],
    a: "We work inside your business, learn how the work really gets done, then build what fits it: automations, AI agents, custom apps and websites, plus content and ad campaigns. Think of it as a forward-deployed engineer. Not one tool off the shelf, but setting your business up for the new AI climate. Everything runs on your own accounts, and we stay on call after launch.",
    links: [{ href: "/how-we-work", label: "How we work" }],
    next: ["start", "sitewise", "own"],
  },
  {
    id: "sitewise",
    q: "What is SiteWise?",
    keys: ["sitewise", "site wise", "concrete", "concreting", "concreter", "app you built", "timesheet", "pours", "crew"],
    a: "SiteWise is the app we built for a concreting business. One app runs the whole operation: jobs and pours, crews, phone timesheets with an approval queue, quotes, client records, and tracking of money, staff, vehicles and equipment. It replaced separate timesheet and project apps, and it connects to Claude and ChatGPT through a custom MCP so the owner can just ask it things. The client tells us it saves a minimum of 10 hours a week across supervisors and admin.",
    links: [{ href: "/work/sitewise", label: "Read the SiteWise story" }],
    next: ["hours", "custom", "start"],
  },
  {
    id: "hours",
    q: "Where do the 10 hours come from?",
    keys: ["10 hours", "ten hours", "hours a week", "save time", "time saved", "how much time", "admin time"],
    a: "Less re-typing, mostly. But the bigger cost is usually the human error around it: a timesheet typed twice and wrong once, a job that gets missed, a pour that runs over budget and nobody knows until the invoice. Putting it all in one place removes the double handling and makes the misses visible while there is still time to fix them.",
    next: ["sitewise", "start"],
  },
  {
    id: "venue",
    q: "Do you work with venues?",
    keys: ["venue", "entertainment", "bowling", "hospitality", "dashboard", "dashboards", "till", "pos", "reviews", "data", "database", "reporting", "bundaberg"],
    a: "Yes. For a family entertainment business in regional Queensland, we set up a secure database hosted in Sydney that pulls in the till, bookings, reviews and enquiries, and feeds live dashboards the owners can check any time. No more stitching reports together by hand.",
    links: [{ href: "/work/venue-operating-system", label: "Read the venue case study" }],
    next: ["own", "data", "start"],
  },
  {
    id: "chatbot",
    q: "Can you build a chatbot like this one?",
    keys: ["chatbot", "chat bot", "faq bot", "assistant", "this chat", "like this", "website chat", "answer questions", "enquiries", "ai agent", "agent"],
    a: "Yes, you're using one. We build FAQ assistants and AI agents trained on your real information and rules, styled to your brand and living on your own website or dashboard. Your customers see your business, not ours. They answer only what they're set up to answer and hand anything else to a person. Hooked into your tools, they can take bookings and enquiries too, not just chat.",
    links: [{ href: "/demo", label: "Try the booking assistant demo" }],
    next: ["mistakes", "quote", "start"],
  },
  {
    id: "quote",
    q: "Can you build an instant quote tool?",
    keys: ["quote", "quoting", "estimate", "estimator", "pricing tool", "price calculator", "calculator", "tradie", "tradies", "trade"],
    a: "Yes. An instant quote tool turns your rates into a price range a customer can get on your website in under a minute, and sends you the lead with every detail filled in. Try the concreting example to see how it feels.",
    links: [{ href: "/demo/quote", label: "Try the quote tool" }],
    next: ["chatbot", "start"],
  },
  {
    id: "media",
    q: "Do you do ads and content?",
    keys: ["ads", "advertising", "ad campaign", "campaigns", "content", "media", "video", "photos", "social", "instagram", "linkedin", "marketing", "ai images", "ai video"],
    a: "Yes. We make campaigns that mix AI with real-world footage and photos of your business, so nothing looks obviously AI-made. The effort goes into the strategy behind it as much as the visuals: who it's for, what it says and where it runs.",
    links: [{ href: "/services/content-and-campaigns", label: "Content and campaigns" }],
    next: ["what", "start"],
  },
  {
    id: "web",
    q: "Do you build websites?",
    keys: ["website", "websites", "web site", "web design", "landing page", "site"],
    a: "Yes, custom websites built around how your customers actually find and contact you. The useful bit is what's wired into them, like an assistant that answers questions or a quote tool that brings in ready-to-price leads.",
    next: ["chatbot", "quote", "start"],
  },
  {
    id: "custom",
    q: "Why custom instead of off the shelf?",
    keys: ["off the shelf", "off-the-shelf", "why custom", "custom", "buy software", "existing software", "subscription"],
    a: "Sometimes off the shelf is right, and we'll say so. It asks you to change how you work to suit it. When the way you work is part of what makes the business good, it's often better to build around it.",
    next: ["own", "start"],
  },
  {
    id: "own",
    q: "Who owns what you build?",
    keys: ["own", "owns", "ownership", "my accounts", "lock in", "locked in", "if we stop", "code"],
    a: "You do. It runs on your accounts and logins, and the code written for your business is yours, as set out in the written agreement. If we ever stopped working together, it keeps running and another developer can take it over.",
    next: ["data", "after"],
  },
  {
    id: "data",
    q: "Where is my data kept?",
    keys: ["data kept", "my data", "privacy", "secure", "security", "where is", "safe", "confidential"],
    a: "In your own tools and in accounts you own, such as your own database. We don't copy your data into a platform of ours, and we treat everything we see in your systems as confidential.",
    next: ["own", "mistakes"],
  },
  {
    id: "mistakes",
    q: "Will AI make mistakes with my customers?",
    keys: ["mistake", "mistakes", "wrong", "accurate", "accuracy", "hallucinate", "trust", "risk"],
    a: "It can, which is why we design for it. Agents work from your real information and rules, answer only what they're set up to answer, and hand anything else to a person. Anything that sends money or makes a promise waits for a person to approve it, and every conversation is logged.",
    next: ["chatbot", "own"],
  },
  {
    id: "time",
    q: "How long until something is live?",
    keys: ["how long", "how quickly", "how fast", "timeline", "when", "live", "weeks", "days"],
    a: "The first system goes live within the first ten days: day one on site, days two and three mapping the three jobs eating the most hours, then building and launching on your accounts.",
    next: ["start", "after"],
  },
  {
    id: "after",
    q: "What happens after launch?",
    keys: ["after launch", "support", "maintain", "maintenance", "ongoing", "breaks", "retainer"],
    a: "We stay on call. We fix what breaks, check in each month, adjust the system as your business changes, and keep building the next piece in the order you choose.",
    next: ["cost", "start"],
  },
  {
    id: "cost",
    q: "What does it cost?",
    keys: ["cost", "costs", "price", "prices", "how much", "pricing", "fee", "fees", "expensive", "budget", "rates"],
    a: "It depends on the scope. We agree the scope and the price with you in writing before any work starts, so there are no surprises. The first 15 minute call is free.",
    links: [BOOK],
    next: ["start", "time"],
  },
  {
    id: "where",
    q: "Where are you based?",
    keys: ["where are you", "based", "location", "brisbane", "queensland", "gold coast", "sunshine coast", "area", "areas", "travel", "on site", "onsite"],
    a: "We're in Brisbane and travel across South East Queensland, including the Gold Coast, Sunshine Coast, Ipswich, Logan and Moreton Bay. The first day is always on site, beside the people doing the work. For further away, ask on the call.",
    next: ["start"],
  },
  {
    id: "who",
    q: "Who will I work with?",
    keys: ["who will", "team", "tyler", "founder", "who runs", "people"],
    a: "Wise AI is a small team on purpose, led by founder Tyler Wise. The people you meet on day one are the people who build your system and answer the phone after it goes live.",
    next: ["start"],
  },
  {
    id: "start",
    q: "How do I get started?",
    keys: ["start", "get started", "begin", "next step", "book", "call", "contact", "talk", "email", "phone", "sign up", "interested"],
    a: "With a free 15 minute call. We ask how your week really runs and tell you plainly whether we can help. If we can, the next step is a day on site. You can also email tyler@wise-ai.au.",
    links: [BOOK],
  },
];

export const ASK_SMALLTALK: { keys: string[]; a: string }[] = [
  { keys: ["hi", "hello", "hey", "g'day", "gday", "morning", "afternoon"], a: "Hi. What would you like to know about Wise AI?" },
  { keys: ["thanks", "thank you", "cheers", "ta"], a: "Any time. Anything else I can answer?" },
];

export const ASK_FALLBACK =
  "I don't have a good answer to that one yet, and I'd rather not guess. Tyler can answer it properly on a quick call.";

export const ASK_LIMIT = 400;

function norm(s: string) {
  return ` ${s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim()} `;
}

/** Best scripted answer for what the visitor typed, or null for the fallback. */
export function askMatch(input: string): { answer?: AskAnswer; text: string } {
  const t = norm(input);
  if (t.trim().length === 0) return { text: ASK_FALLBACK };

  let best: AskAnswer | undefined;
  let bestScore = 0;
  for (const ans of ASK_ANSWERS) {
    let score = 0;
    for (const k of ans.keys) {
      if (t.includes(` ${k} `) || (k.includes(" ") && t.includes(k))) score += k.split(" ").length * 2 + (k.length > 6 ? 1 : 0);
    }
    if (score > bestScore) {
      bestScore = score;
      best = ans;
    }
  }
  if (best) return { answer: best, text: best.a };

  const words = t.trim().split(" ");
  if (words.length <= 4) {
    for (const s of ASK_SMALLTALK) if (s.keys.some((k) => t.includes(` ${k} `))) return { text: s.a };
  }
  return { text: ASK_FALLBACK };
}

export function askById(id: string) {
  return ASK_ANSWERS.find((a) => a.id === id);
}
