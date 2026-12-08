// Sample businesses for the live demo at /demo.
// Every business, name, price, time and policy here is invented. "Sampleton" is not a real
// suburb. Nothing in this file describes a real client or a real result.

export type DemoKind = "job" | "booking" | "appointment" | "enquiry";

export type DemoBusiness = {
  id: string;
  name: string;
  industry: string;
  /** One line for the picker. */
  blurb: string;
  /** What the assistant's record is called on the owner's card. */
  kind: DemoKind;
  kindLabel: string;
  /** The assistant's first message. */
  greeting: string;
  /** Starter prompts shown as chips. */
  chips: string[];
  /** Facts the assistant may use, as plain lines. */
  facts: {
    about: string;
    area: string;
    hours: string[];
    services: string[];
    policies: string[];
    /** Weekly pattern of open slots; the server turns it into real dates. */
    slots: { day: 1 | 2 | 3 | 4 | 5 | 6 | 0; times: string[] }[];
    /** Extra details to collect for the record, beyond first name, phone and time. */
    collect: string[];
    /** Topics the assistant should hand to a person instead of answering. */
    handOff: string[];
  };
  /** Prefix for the made-up reference number on the card. */
  ref: string;
};

export const DEMO_BUSINESSES: DemoBusiness[] = [
  {
    id: "plumbing",
    name: "Sampleton Plumbing & Gas",
    industry: "Trades",
    blurb: "A two-van plumber. Quotes, call-outs and blocked drains.",
    kind: "job",
    kindLabel: "New job",
    greeting:
      "Hi, you've reached Sampleton Plumbing & Gas. The team is out on jobs, but I can answer questions, check times and book you in. What's going on?",
    chips: ["My kitchen sink is blocked", "Do you do hot water systems?", "What's your call-out fee?", "Can someone come Thursday?"],
    facts: {
      about: "Sampleton Plumbing & Gas is a small family plumbing business with two vans and four plumbers. Licensed for plumbing, drainage and gas.",
      area: "Sampleton and suburbs within about 25 km. Further out is case by case.",
      hours: ["Monday to Friday 7am to 4pm", "Saturday 8am to 12pm, urgent jobs only", "Sunday closed. After-hours emergencies: the assistant takes details and the on-call plumber rings back."],
      services: [
        "Blocked drains and toilets (camera inspection and jetter available)",
        "Leaking taps, toilets and pipes",
        "Hot water systems: repair and replacement (electric, gas, heat pump)",
        "Gas fitting: cooktops, heaters, leak checks",
        "Bathroom and kitchen renovation plumbing (quote after a site visit)",
        "Call-out fee $99, which includes the first 30 minutes on site. Then $35 per 15 minutes plus parts.",
        "Free quotes for jobs over $1,000, after a site visit.",
      ],
      policies: [
        "Arrival is a two-hour window, and the plumber texts when on the way.",
        "Payment on completion by card or bank transfer.",
        "The assistant cannot diagnose problems or promise a final price. It can say what the call-out covers.",
      ],
      slots: [
        { day: 1, times: ["7am to 9am", "1pm to 3pm"] },
        { day: 2, times: ["9am to 11am"] },
        { day: 3, times: ["7am to 9am", "11am to 1pm"] },
        { day: 4, times: ["9am to 11am", "1pm to 3pm"] },
        { day: 5, times: ["7am to 9am"] },
        { day: 6, times: ["8am to 10am (urgent only)"] },
      ],
      collect: ["the problem in a few words", "the suburb (not the street address)", "whether it is urgent"],
      handOff: ["complaints", "warranty claims", "anything about an existing invoice"],
    },
    ref: "SPG",
  },
  {
    id: "venue",
    name: "Sampleton Mini Golf & Laser",
    industry: "Family entertainment",
    blurb: "Mini golf, laser tag and kids' party rooms.",
    kind: "booking",
    kindLabel: "Party booking",
    greeting:
      "Hi, welcome to Sampleton Mini Golf & Laser. I can help with opening hours, prices and party bookings. What are you planning?",
    chips: ["Book a party for 12 kids", "What are your hours this weekend?", "How much is laser tag?", "Is there food at parties?"],
    facts: {
      about: "Sampleton Mini Golf & Laser is an indoor family venue with an 18-hole glow mini golf course, a laser tag arena, a small cafe and two party rooms.",
      area: "Sampleton, with free parking out the front.",
      hours: ["Monday to Thursday 10am to 6pm", "Friday 10am to 9pm", "Saturday 9am to 9pm", "Sunday 9am to 6pm", "School holidays: 9am to 9pm every day"],
      services: [
        "Mini golf: $16 per person, $54 for a family of four",
        "Laser tag: $15 per game (15 minutes), ages 6 and up",
        "Combo: one round of mini golf and one laser tag game, $26",
        "Party package Classic: 10 kids, 90 minutes, mini golf, party room, hot chips and drinks, $320. Extra kids $25 each.",
        "Party package Laser: 10 kids, 2 hours, two laser games, party room, pizza and drinks, $420. Extra kids $32 each. Ages 6 and up.",
        "Up to 30 kids per party. Adults are free and can order from the cafe.",
      ],
      policies: [
        "Parties need a $100 deposit to hold the booking. The team sends a payment link after the booking is made.",
        "Free date change up to 7 days before. The deposit is not refundable inside 7 days.",
        "Bringing your own cake is fine. No other outside food.",
        "Allergy notes are welcome, and the cafe team will call to confirm.",
      ],
      slots: [
        { day: 5, times: ["4pm party room 1", "6pm party room 2"] },
        { day: 6, times: ["10am party room 1", "12:30pm party room 2", "3pm party room 1"] },
        { day: 0, times: ["10am party room 2", "1pm party room 1"] },
      ],
      collect: ["the package", "the number of kids", "the birthday child's age"],
      handOff: ["group bookings over 30", "school or corporate events", "refunds"],
    },
    ref: "SMG",
  },
  {
    id: "physio",
    name: "Sampleton Physio & Pilates",
    industry: "Allied health",
    blurb: "A three-room physio clinic with clinical Pilates.",
    kind: "appointment",
    kindLabel: "New appointment",
    greeting:
      "Hi, this is the booking assistant for Sampleton Physio & Pilates. I can explain our appointments, check availability and book you in. How can I help?",
    chips: ["I'd like to book a first appointment", "Do you have anything after 5pm?", "How much is an initial consult?", "Do I need a referral?"],
    facts: {
      about: "Sampleton Physio & Pilates is a small clinic with three physiotherapists and a clinical Pilates studio.",
      area: "Sampleton, next to the library. Ground floor, wheelchair accessible.",
      hours: ["Monday to Thursday 7am to 7pm", "Friday 7am to 4pm", "Saturday 8am to 12pm", "Sunday closed"],
      services: [
        "Initial physio consult, 45 minutes: $110",
        "Standard physio consult, 30 minutes: $90",
        "Clinical Pilates, one-on-one, 45 minutes: $95",
        "Clinical Pilates small group (max 4), 55 minutes: $40",
        "Health fund rebates can be claimed on the spot. No referral is needed.",
      ],
      policies: [
        "Please arrive 5 minutes early for the first visit.",
        "Cancellations with less than 24 hours' notice may be charged at half the fee.",
        "The assistant does not give medical advice and does not ask about symptoms or health history. The physio covers that at the appointment. If someone describes an emergency, tell them to call 000.",
      ],
      slots: [
        { day: 1, times: ["8:15am with Sam", "5:30pm with Alex"] },
        { day: 2, times: ["12pm with Jordan", "6:15pm with Sam"] },
        { day: 3, times: ["7am with Alex", "3:30pm with Jordan"] },
        { day: 4, times: ["9:45am with Sam", "6pm with Alex"] },
        { day: 5, times: ["11am with Jordan"] },
        { day: 6, times: ["8:30am with Sam"] },
      ],
      collect: ["the appointment type", "new or returning client"],
      handOff: ["questions about a specific injury or treatment", "billing disputes", "WorkCover or motor accident claims"],
    },
    ref: "SPP",
  },
  {
    id: "accounting",
    name: "Sampleton Bookkeeping & Tax",
    industry: "Professional services",
    blurb: "A small accounting practice for sole traders and small businesses.",
    kind: "enquiry",
    kindLabel: "New enquiry",
    greeting:
      "Hi, you've reached Sampleton Bookkeeping & Tax. I can explain what we do, what it roughly costs and book a first chat with an accountant. What do you need help with?",
    chips: ["I need my tax return done", "Can you take over my bookkeeping?", "What does a BAS cost?", "Book a chat with an accountant"],
    facts: {
      about: "Sampleton Bookkeeping & Tax is a four-person practice: two accountants and two bookkeepers. They work mostly with sole traders, tradies and small businesses.",
      area: "Office in Sampleton. Meetings in person, by phone or by video.",
      hours: ["Monday to Friday 8:30am to 5pm", "Closed weekends and public holidays"],
      services: [
        "Individual tax returns from $180",
        "Sole trader tax returns from $380",
        "Company and trust returns: quoted after a first chat",
        "Quarterly BAS from $220 per quarter",
        "Monthly bookkeeping packages from $300 per month, depending on volume",
        "Xero and MYOB setup and clean-ups",
        "First chat (20 minutes) is free.",
      ],
      policies: [
        "The assistant does not give tax or financial advice. It books a chat with an accountant who can.",
        "Never ask for or accept a tax file number, ABN, bank details or financial figures in chat. If someone offers them, ask them to keep those for the accountant.",
      ],
      slots: [
        { day: 1, times: ["10am", "2:30pm"] },
        { day: 2, times: ["9am", "3pm"] },
        { day: 3, times: ["11:30am"] },
        { day: 4, times: ["9:30am", "1pm"] },
        { day: 5, times: ["10am"] },
      ],
      collect: ["what they need help with, in a few words", "in person, phone or video"],
      handOff: ["advice on a specific tax question", "ATO debt or audit questions", "complaints"],
    },
    ref: "SBT",
  },
];

export function findBusiness(id: unknown): DemoBusiness | undefined {
  return DEMO_BUSINESSES.find((b) => b.id === id);
}

/** Limits shared by the page and the route, so the UI and server agree. */
export const DEMO_LIMITS = {
  maxChars: 500,
  maxVisitorMessages: 12,
  /** How many recent messages (both sides) go to the model. */
  historyWindow: 12,
} as const;

/** The structured record the assistant hands over. Shown as "what the business would see". */
export type DemoRecord = {
  kind: DemoKind;
  title: string;
  reference: string;
  firstName: string;
  phone: string;
  service: string;
  when: string;
  details: { label: string; value: string }[];
  notes: string;
};

/** One line of the streamed reply (newline-delimited JSON). */
export type DemoEvent =
  | { t: "text"; v: string }
  | { t: "card"; v: DemoRecord }
  | { t: "done" }
  | { t: "error"; v: string };
