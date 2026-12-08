import Link from "next/link";
import { Cards, Close, Faq, PageHead, Section } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import "../company.css";

export const metadata = pageMeta({
  title: "Our stack: Supabase, Postgres, Vercel and Claude",
  description:
    "What Wise AI builds on and why: Supabase and Postgres on accounts you own, Vercel front ends, and AI agents on Claude with a person signing off. Brisbane based.",
  path: "/stack",
});

const stack = [
  {
    kicker: "Backend",
    title: "Supabase",
    text: "Auth, file storage, realtime updates and edge functions in one place, with row-level security on every table so each person sees only what they should.",
  },
  {
    kicker: "Data",
    title: "Postgres",
    text: "One proper database the client owns, instead of data scattered across apps and spreadsheets. Standard SQL, so it is never a dead end.",
  },
  {
    kicker: "Front end",
    title: "Vercel",
    text: "Fast front ends on a global network, with a preview link for every change, so owners see and approve updates before they go live.",
  },
  {
    kicker: "AI",
    title: "Agents on Claude",
    text: "Agents that use tools on live data: checking calendars, reading records, drafting replies. Anything that sends or spends waits for a person to sign off.",
  },
];

const security = [
  { title: "Client-owned accounts", text: "The database, hosting, code repository and AI keys sit in accounts the client owns. We are invited in, and can be removed." },
  { title: "Least privilege", text: "Every person, agent and integration gets only the access it needs. Row-level security enforces it in the database, not just the app." },
  { title: "Secrets never in code", text: "Keys and passwords live in the platform's secret store, never in the repository or in a chat message." },
  { title: "Audit logs", text: "What changed, who or what changed it, and when. Agent actions are logged with what they did and the data they used." },
  { title: "Undo", text: "Every change an agent makes is logged and record changes can be rolled back. Anything that sends or spends is a draft until a person approves it." },
  { title: "Human sign-off", text: "Anything that sends a message that matters, moves money or changes a record people rely on goes past a person first." },
];

const faqs = [
  { q: "Are you a Supabase, Vercel or Anthropic partner?", a: "No. We do not claim partner or certified status with any vendor. We choose these tools because they are reliable, well documented and let the client own their accounts." },
  { q: "Can you work with a stack other than this one?", a: "Yes. For a business, we connect to whatever tools it already runs on. For a product team, we work in your stack and follow your conventions." },
  { q: "Which AI models do you use?", a: "We build agents on Claude by default, and the assistant in a business operating system can also connect to the AI a client already uses. The model is a choice, not a lock-in." },
  { q: "What does this website run on?", a: "This site is built with Next.js and hosted on Vercel." },
];

export default function StackPage() {
  return (
    <>
      <PageHead
        eyebrow="Stack"
        title="A production stack."
        dim="Not a no-code toy."
        lede="For technical buyers and product teams: what we build on, why, and how we keep client data safe and owned by the client."
        trail={[{ name: "Stack", path: "/stack" }]}
      >
        <div className="ctas" data-r>
          <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
          <Link className="btn btn-ghost" href="/demo">Try the live demo</Link>
        </div>
      </PageHead>

      <Section tight eyebrow="What we build on" title="Four pieces." dim="Each chosen for a reason.">
        <Cards cols={4} items={stack} />
      </Section>

      <Section eyebrow="Why this stack" title="Boring where it counts." dim="Owned by the client.">
        <div className="split">
          <div className="co-text" data-r>
            <p>
              Small businesses need systems that keep running when nobody is watching them. So we build on <b>proven, well documented tools</b> that a competent developer anywhere could pick up, rather than a platform of our own.
            </p>
            <p>
              <b>Postgres</b> holds the data in one place, with real relationships between jobs, customers, bookings and payments. <b>Supabase</b> wraps it with sign-in, storage, realtime updates and edge functions, and enforces who can see what at the database level. <b>Vercel</b> serves the screens quickly and gives every change a preview link. <b>Claude</b> powers agents that read and act on that live data through tools we define, inside rules we agree with the owner.
            </p>
            <p>The result is one system, on accounts the client owns, that we can extend month by month without starting again.</p>
          </div>
          <div className="panel" data-r>
            <h3>How an agent is wired</h3>
            <ul>
              <li>Reads live data through narrow, named tools</li>
              <li>Each tool checks permissions in the database</li>
              <li>Drafts anything that sends or spends</li>
              <li>A person approves, then it runs</li>
              <li>Every step logged, record changes can be rolled back</li>
            </ul>
            <p className="note">The rules for what an agent may do alone, and what waits for a person, are agreed with the owner for each business.</p>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="Security and ownership" title="Safe by design." dim="Yours by default.">
        <Cards cols={3} items={security} />
      </Section>

      <Section eyebrow="For product teams" title="Embed us" dim="with your team.">
        <div className="split">
          <div className="co-text" data-r>
            <p>
              Running your own product on Supabase, Postgres or Vercel, or adding AI agents to one? We can work inside your team the same way we work inside a business: in your repository, your tickets and your stand-ups, shipping to your preview links.
            </p>
            <p>
              Typical work: agent features that act on live data with human sign-off, row-level security reviews, edge functions and integrations, and getting a prototype ready for real users. We are a small team, so we take on a small number of these at a time.
            </p>
            <div className="ctas" style={{ marginTop: 24 }}>
              <Link className="btn btn-primary" href="/book">Talk to us about your team</Link>
            </div>
          </div>
          <div className="panel" data-r>
            <h3>How we fit in</h3>
            <ul>
              <li>Your repository, your conventions, your review process</li>
              <li>Small pull requests with preview links</li>
              <li>Secrets stay in your secret store</li>
              <li>Written notes so your team owns what we built</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="Questions" title="Technical questions," dim="answered.">
        <Faq items={faqs} />
        <div className="ctas co-center" data-r>
          <Link className="btn btn-ghost" href="/services/business-operating-system">Business operating system</Link>
          <Link className="btn btn-ghost" href="/work/sitewise">SiteWise: built for one business, not for sale</Link>
        </div>
      </Section>

      <Close />
    </>
  );
}
