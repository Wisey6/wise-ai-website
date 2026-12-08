import { INDUSTRIES, SERVICES } from "@/lib/site";

/**
 * "How it can work" walk-throughs. Every one is an illustrative example with an invented,
 * generic business: it says what the system does, never what it achieved.
 */

export type IndustrySlug = (typeof INDUSTRIES)[number]["slug"];
export type ServiceSlug = (typeof SERVICES)[number]["slug"];
export type Actor = "customer" | "system" | "team" | "owner";

export type Step = { who: Actor; does: string; note: string };

export type Example = {
  slug: string;
  industry: IndustrySlug;
  title: string;
  situation: string;
  steps: Step[];
  ownerSees: string;
  tools: string[];
  service: ServiceSlug;
};

/** What each industry calls the person on the other end. */
export const CUSTOMER_LABEL: Record<IndustrySlug, string> = {
  trades: "Customer",
  "venues-hospitality": "Guest",
  "clinics-allied-health": "Patient",
  "professional-services": "Client",
};

export const ACTOR_LABEL: Record<Exclude<Actor, "customer">, string> = {
  system: "The system",
  team: "Your team",
  owner: "You",
};

export const EXAMPLES: Example[] = [
  // ---------- Trades ----------
  {
    slug: "missed-call-booked-job",
    industry: "trades",
    title: "A missed call becomes a booked job",
    situation: "You are under a house on a job when a new customer rings about a leaking hot water system, and you cannot pick up.",
    steps: [
      { who: "customer", does: "Calls and gets no answer", note: "It is mid-morning and you are on the tools." },
      { who: "system", does: "Texts back straight away", note: "A friendly SMS from your business number asks what the job is, the address and a good time, with a link to send photos." },
      { who: "customer", does: "Replies with details and photos", note: "The answers land on a new job card, not buried in your messages." },
      { who: "system", does: "Offers times from your real diary", note: "It checks your job management app for open slots and suggests two. Anything that sounds urgent is texted to you straight away." },
      { who: "customer", does: "Picks a time", note: "The job is booked, a confirmation goes out, and a reminder follows the day before." },
      { who: "team", does: "Sees it on the day's job list", note: "Whoever is going has the address, notes and photos on their phone." },
    ],
    ownerSees: "A booked job with photos and notes in your job management app, linked to the missed call it came from. Urgent ones reach your phone first, so the call is still yours.",
    tools: ["Your business phone and SMS", "Your job management app (for example ServiceM8 or Tradify)", "Google Calendar"],
    service: "ai-agents",
  },
  {
    slug: "site-photos-same-day-quote",
    industry: "trades",
    title: "Site photos become a quote sent the same day",
    situation: "You have measured up and taken photos, but the quote usually waits until Sunday night at the kitchen table.",
    steps: [
      { who: "team", does: "Takes photos and a voice note on site", note: "Measurements, access, materials: said out loud into the phone before leaving." },
      { who: "system", does: "Turns the notes into a draft quote", note: "It reads the notes, uses your current rates and line items, and lays it out in your usual quote format." },
      { who: "owner", does: "Checks it and adjusts", note: "You open the draft on your phone, change a line or two and approve it. Nothing goes out without you." },
      { who: "system", does: "Sends it to the customer", note: "The quote goes out with the site photos and a link to accept." },
      { who: "customer", does: "Accepts online", note: "Acceptance creates the job and, if you take one, the deposit invoice." },
      { who: "system", does: "Follows up if it goes quiet", note: "No answer after a few days? A polite nudge goes out and you are told." },
    ],
    ownerSees: "One list: quotes waiting for your approval, quotes sent, and which ones are accepted or need a call.",
    tools: ["Your phone", "Your job management or quoting app", "Your accounting software (for example Xero or MYOB)"],
    service: "automations",
  },
  {
    slug: "job-done-invoice-and-review",
    industry: "trades",
    title: "A finished job becomes an invoice and a review request",
    situation: "The job is finished at 3pm, but the invoice goes out whenever someone gets round to it.",
    steps: [
      { who: "team", does: "Marks the job complete", note: "One tap in the app, with the final photos and any extra materials used." },
      { who: "system", does: "Builds the invoice", note: "Line items come from the accepted quote plus the variations recorded on the day." },
      { who: "owner", does: "Approves, or lets standard jobs go", note: "Routine jobs can send on their own. Anything unusual waits for you." },
      { who: "system", does: "Sends it and syncs your books", note: "The invoice goes to the customer with a payment link and lands in your accounting software, ready to reconcile." },
      { who: "customer", does: "Pays from the invoice", note: "Card or bank transfer, whichever you already accept." },
      { who: "system", does: "Asks for a review once paid", note: "A short thank-you with a link to your Google review page. Sent after payment, and only once." },
    ],
    ownerSees: "Jobs finished today, invoices sent, paid and outstanding, without re-typing a single line.",
    tools: ["Your job management app", "Your accounting software (for example Xero or MYOB)", "Your Google Business Profile"],
    service: "automations",
  },
  {
    slug: "phone-timesheets-payroll-ready",
    industry: "trades",
    title: "Timesheets from the phone become payroll ready to run",
    situation: "Every Monday someone chases paper timesheets and old texts to work out who worked where.",
    steps: [
      { who: "team", does: "Clocks on at the site", note: "The crew taps on and off on their phone and picks the job from today's list." },
      { who: "system", does: "Checks for gaps the same day", note: "Missing clock-offs, overlapping jobs or very long days are flagged that afternoon, not next week." },
      { who: "team", does: "Fixes it on the spot", note: "A text asks the worker to confirm their finish time while they still remember it." },
      { who: "owner", does: "Approves the week", note: "One screen on Friday: each person's hours by job. Approve the lot or change one." },
      { who: "system", does: "Sends hours to payroll", note: "Approved hours go to the payroll in your accounting software, and the labour cost lands against each job." },
    ],
    ownerSees: "Hours by person and by job, approved and ready for your pay run, plus what each job really cost in labour.",
    tools: ["Your crew's phones", "Your accounting and payroll software (for example Xero or MYOB)", "Your job management app"],
    service: "business-operating-system",
  },

  // ---------- Venues and hospitality ----------
  {
    slug: "party-enquiry-paid-deposit",
    industry: "venues-hospitality",
    title: "A party enquiry becomes a paid deposit",
    situation: "A parent messages at 9pm asking about a birthday party for twelve kids on a Saturday afternoon.",
    steps: [
      { who: "customer", does: "Asks on your website or socials", note: "How much for twelve kids, and is the 21st free?" },
      { who: "system", does: "Answers with real availability", note: "It checks the party calendar and your packages, then replies with the open times and what each package includes." },
      { who: "customer", does: "Picks a package and a time", note: "From a short booking form, on their phone, that night." },
      { who: "system", does: "Takes the deposit", note: "Your own checkout collects the deposit, the child's name and any dietary notes." },
      { who: "system", does: "Tells the floor and the kitchen", note: "The booking appears in the party calendar and the kitchen gets the food numbers." },
      { who: "system", does: "Confirms numbers before the day", note: "A few days out it asks for final numbers and sends the link for the balance." },
    ],
    ownerSees: "Every party booking with its deposit paid, final numbers and what is still owing, in one calendar.",
    tools: ["Your booking system", "Your payment checkout (for example Square)", "Your website and social inbox"],
    service: "ai-agents",
  },
  {
    slug: "roster-gap-shift-filled",
    industry: "venues-hospitality",
    title: "A roster gap becomes a filled shift",
    situation: "A staff member calls in sick at 7am for the Saturday lunch shift.",
    steps: [
      { who: "team", does: "Says they cannot make it", note: "A text, or a tap in the rostering app." },
      { who: "system", does: "Works out who can cover", note: "It checks availability, skills (coffee, bar, kitchen) and who is already close to their hours." },
      { who: "system", does: "Offers the shift", note: "A message goes to the best fits. First to accept gets it." },
      { who: "team", does: "Someone accepts on their phone", note: "Everyone else is told the shift has gone." },
      { who: "owner", does: "Gets told it is sorted", note: "If no one takes it within the hour you set, you get the call instead." },
    ],
    ownerSees: "The gap, who covered it and the updated roster, without a round of phone calls. Pay and award rules stay in your rostering and payroll system, which remains the record.",
    tools: ["Your rostering app", "SMS", "Your payroll software"],
    service: "automations",
  },
  {
    slug: "end-of-day-takings-reconciled",
    industry: "venues-hospitality",
    title: "End of day becomes takings reconciled",
    situation: "After close, someone counts the till, adds up card sales and types it all into a spreadsheet.",
    steps: [
      { who: "team", does: "Closes the registers", note: "The cash count goes into a short form on the tablet behind the counter." },
      { who: "system", does: "Pulls in the day's sales", note: "Card and cash totals from your point of sale, plus deposits and bookings from your booking system." },
      { who: "system", does: "Matches it all up", note: "It compares what was sold with what was taken and flags any difference." },
      { who: "owner", does: "Reads one line in the morning", note: "Balanced, or here is the difference and where it came from." },
      { who: "system", does: "Posts the summary to your books", note: "A daily summary goes to your accounting software, coded the way your bookkeeper wants it." },
    ],
    ownerSees: "Each day's takings by area (bar, kitchen, attractions) with any variance highlighted, and the books already up to date.",
    tools: ["Your point of sale (for example Square)", "Your booking system", "Your accounting software (for example Xero or MYOB)"],
    service: "business-operating-system",
  },
  {
    slug: "league-night-attendance-payments",
    industry: "venues-hospitality",
    title: "League night becomes attendance and payments tracked",
    situation: "Weekly leagues run off a paper sheet, someone's memory and a spreadsheet nobody quite trusts.",
    steps: [
      { who: "customer", does: "Players check in", note: "Staff tap who turned up for each team, or players scan a code at the counter." },
      { who: "system", does: "Records the week", note: "Attendance is saved against the team, the round and the season." },
      { who: "system", does: "Matches payments to players", note: "Payments taken at the counter or online are matched to the right player and week." },
      { who: "system", does: "Reminds anyone behind", note: "A friendly message goes out before the next round, not an awkward word at the counter." },
      { who: "owner", does: "Checks the season at a glance", note: "Who is in, who showed up and who has paid, always current." },
    ],
    ownerSees: "Every league in one view: teams, weekly attendance and payments reconciled, with nothing typed in twice.",
    tools: ["Your point of sale or payment system", "Email and SMS", "A simple check-in screen at the counter"],
    service: "business-operating-system",
  },

  // ---------- Clinics and allied health ----------
  {
    slug: "new-patient-intake-before-arrival",
    industry: "clinics-allied-health",
    title: "A new patient booking becomes intake done before arrival",
    situation: "New patients fill in forms on a clipboard in the waiting room, and reception types them up later.",
    steps: [
      { who: "customer", does: "Books online", note: "Through the booking page you already have." },
      { who: "system", does: "Sends the right intake form", note: "A secure form matched to the appointment type goes out by SMS or email." },
      { who: "customer", does: "Fills it in at home", note: "History, referral details, health fund and consent, at their own pace." },
      { who: "system", does: "Files it in your practice software", note: "Answers go into the patient's record in your practice management system, not into a separate copy somewhere else." },
      { who: "system", does: "Nudges once if it is not back", note: "One reminder the day before the appointment." },
      { who: "team", does: "Reads a clean summary", note: "The practitioner sees the answers before the session, with anything flagged at the top." },
    ],
    ownerSees: "Which new patients have finished intake ahead of today's sessions, and which have not, so reception knows who to help at the desk.",
    tools: ["Your practice management system (for example Cliniko)", "Secure online forms", "SMS and email"],
    service: "automations",
  },
  {
    slug: "cancellation-refilled-from-waitlist",
    industry: "clinics-allied-health",
    title: "A cancellation becomes a slot refilled from the waitlist",
    situation: "A patient cancels tomorrow's 10am, and the gap usually stays empty because nobody has time to ring around.",
    steps: [
      { who: "customer", does: "Cancels by replying to a reminder", note: "\"Sorry, can't make it tomorrow.\"" },
      { who: "system", does: "Frees the slot", note: "The appointment is cancelled in your booking system, following your cancellation policy." },
      { who: "system", does: "Offers it to the waitlist", note: "Patients waiting for that practitioner and appointment type get a text, in the order you choose." },
      { who: "customer", does: "First to reply gets it", note: "They are booked straight in. Everyone else is told the time has gone." },
      { who: "team", does: "Sees the change in the day view", note: "No phone tag. Reception just sees the new name in the slot." },
    ],
    ownerSees: "Cancellations, which were refilled from the waitlist and which stayed empty, by practitioner.",
    tools: ["Your practice management system (for example Cliniko)", "SMS"],
    service: "automations",
  },
  {
    slug: "recalls-and-reminders",
    industry: "clinics-allied-health",
    title: "Recalls and reminders that go out on their own",
    situation: "Patients due for a review drift away because the recall list lives in a spreadsheet, or in someone's head.",
    steps: [
      { who: "team", does: "Sets the recall at the visit", note: "The practitioner picks \"review in six weeks\" or similar, in the notes they already write." },
      { who: "system", does: "Keeps the list", note: "Every patient due back is tracked against their date." },
      { who: "system", does: "Sends the reminder when it is due", note: "A friendly message with a link to book with the same practitioner." },
      { who: "customer", does: "Books from the link", note: "Straight into the calendar." },
      { who: "system", does: "Follows up once, then hands over", note: "No booking? One more message, then the patient goes onto a short call list for reception." },
    ],
    ownerSees: "Who is due back, who has rebooked, and a short call list for reception instead of a long spreadsheet.",
    tools: ["Your practice management system (for example Cliniko)", "SMS and email"],
    service: "automations",
  },
  {
    slug: "after-hours-enquiry-answered",
    industry: "clinics-allied-health",
    title: "An after-hours enquiry answered properly",
    situation: "Someone with a sore back looks up a physio at 9pm and wants to know if they can be seen tomorrow.",
    steps: [
      { who: "customer", does: "Asks on your website", note: "\"Do I need a referral? Can I get in tomorrow?\"" },
      { who: "system", does: "Answers from your own information", note: "An assistant that knows your services, fees, hours and policies answers plainly. It does not give clinical advice." },
      { who: "system", does: "Shows real openings", note: "It reads tomorrow's availability and offers a time." },
      { who: "customer", does: "Books, or asks for a call back", note: "Either way, their details are taken once." },
      { who: "system", does: "Passes anything clinical to a person", note: "Questions about symptoms or treatment are held for the team, and the patient is told a practitioner will reply." },
      { who: "team", does: "Picks it up in the morning", note: "Overnight bookings and messages are waiting in one place." },
    ],
    ownerSees: "Overnight enquiries: what was answered, what was booked and what needs a person. Patient details stay in your own systems.",
    tools: ["Your website", "Your practice management system (for example Cliniko)", "Email"],
    service: "ai-agents",
  },

  // ---------- Professional services ----------
  {
    slug: "enquiry-qualified-and-booked",
    industry: "professional-services",
    title: "A new enquiry becomes a qualified, booked meeting",
    situation: "Enquiries come in through the website form and sit in a shared inbox until someone has time to reply.",
    steps: [
      { who: "customer", does: "Fills in the website form", note: "A few lines about what they need." },
      { who: "system", does: "Asks the questions you would ask", note: "Type of work, timeframe and anything else you need to know, in a short, polite reply." },
      { who: "system", does: "Checks it is work you take on", note: "It matches the answers against the work you do. Anything outside it is politely pointed elsewhere." },
      { who: "customer", does: "Books a time", note: "From your real calendar availability." },
      { who: "system", does: "Prepares the file", note: "A contact record and a one-page summary land in your CRM or practice software before the meeting." },
      { who: "team", does: "Walks in prepared", note: "Conflict checks and the decision to take the work on stay with you." },
    ],
    ownerSees: "New enquiries, which became meetings and which were referred on, and why, without anyone sorting the inbox.",
    tools: ["Your website form", "Google Calendar or Outlook", "Your CRM or practice management software"],
    service: "ai-agents",
  },
  {
    slug: "documents-chased-until-received",
    industry: "professional-services",
    title: "Documents chased until they arrive",
    situation: "It is tax time and half your clients have not sent their paperwork.",
    steps: [
      { who: "team", does: "Sets each client's checklist", note: "What is needed from them this year, often copied from last year." },
      { who: "system", does: "Sends a personal request", note: "Exactly what is missing for that client, with a secure upload link." },
      { who: "customer", does: "Uploads what they have", note: "From their phone or computer, in any order." },
      { who: "system", does: "Files it and re-asks for the rest", note: "Each upload is filed against the client and the list updates. Reminders go out for what is still missing, at a pace you set." },
      { who: "team", does: "Starts work when it is complete", note: "The job moves to ready only when everything is in." },
    ],
    ownerSees: "For every client: what is in, what is missing and how many reminders have gone out, on one screen.",
    tools: ["Email", "Your document storage (for example Google Drive or SharePoint)", "Your practice management software"],
    service: "automations",
  },
  {
    slug: "meeting-notes-tasks-follow-up",
    industry: "professional-services",
    title: "A meeting becomes notes, tasks and a follow-up drafted",
    situation: "After a client meeting, writing it up and sending the follow-up takes longer than the meeting did.",
    steps: [
      { who: "team", does: "Holds the meeting", note: "With the client's agreement, the meeting is recorded, or notes are typed as usual." },
      { who: "system", does: "Writes up the notes", note: "A summary, the decisions made and the action items, in your format." },
      { who: "system", does: "Creates the tasks", note: "Each action goes to the right person with a due date, in your task or practice system." },
      { who: "system", does: "Drafts the follow-up email", note: "A plain summary and next steps for the client, ready for review." },
      { who: "owner", does: "Reviews and sends", note: "You edit and send. Nothing goes to a client without a person approving it." },
    ],
    ownerSees: "Notes filed against the client, tasks assigned, and a follow-up sent the same day.",
    tools: ["Google Meet, Microsoft Teams or Zoom", "Email", "Your practice or task management software"],
    service: "ai-agents",
  },
  {
    slug: "overdue-invoice-polite-chase",
    industry: "professional-services",
    title: "An overdue invoice becomes a polite chase",
    situation: "Chasing money is nobody's favourite job, so overdue invoices sit until the end of the month.",
    steps: [
      { who: "system", does: "Notices the due date pass", note: "It watches invoices in your accounting software." },
      { who: "system", does: "Sends a friendly reminder", note: "A polite note in your voice with the invoice attached and a payment link." },
      { who: "customer", does: "Pays, or replies", note: "A reply like \"paying Friday\" is noted against the invoice and the chase pauses." },
      { who: "system", does: "Escalates gently, then stops", note: "A firmer note later on, on the schedule you set. After that it stops and adds the client to your call list." },
      { who: "owner", does: "Makes the calls that matter", note: "Key clients and large balances are flagged so you can handle them yourself." },
    ],
    ownerSees: "Overdue invoices, reminders sent, promises to pay and the short list of people who need a personal call.",
    tools: ["Your accounting software (for example Xero or MYOB)", "Email"],
    service: "automations",
  },
];

export const exampleBySlug = (slug: string) => EXAMPLES.find((e) => e.slug === slug);
export const examplesFor = (industry: IndustrySlug) => EXAMPLES.filter((e) => e.industry === industry);
