import Link from "next/link";
import { Close, Compare, Faq, PageHead, Section, Steps } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import "../company.css";

export const metadata = pageMeta({
  title: "How we work: on site, then live in days",
  description:
    "How we work with Brisbane businesses: a day on site, two days mapping the jobs eating your hours, a live system on your accounts in ten days, then on call.",
  path: "/how-we-work",
});

const method = [
  {
    when: "Day 1",
    name: "On site",
    text: "We come to you and watch how the work really happens: who answers the phone, how a booking turns into a job, where the same thing gets typed twice, what lives in someone's head. We look at the tools you already pay for and how they connect, or do not.",
    need: "An hour with the owner, and time beside whoever does the bookings, the phones and the books while they work as normal.",
    have: "A plain list of where the hours go, written in your words, not ours.",
  },
  {
    when: "Days 2–3",
    name: "Map",
    text: "Together we pick the three jobs eating the most hours and agree what done looks like in numbers, such as invoices chased without anyone touching them, or bookings confirmed within a minute. We rank each job on how much time it takes, how repeatable it is, how clean its data is, and how risky it would be to get wrong, and we start with the safest valuable one.",
    need: "The owner for a short session to agree the order, and logins or access to the tools we will connect.",
    have: "A written scope: the first system, what it will do, what it will not do, and how we will know it works.",
  },
  {
    when: "Days 4–10",
    name: "Ship",
    text: "We build the first system on your own accounts and put it live while we are still in the room. Your team uses it on real work, we watch where it trips them up, and we fix it the same day. Anything that sends money or a message that matters waits for a person to approve it.",
    need: "The people who will use it, for short check-ins and a quick walk-through on the day it goes live.",
    have: "A working system on your accounts, the logins, and a short note of what runs, when, and how to switch it off.",
  },
  {
    when: "After",
    name: "Run",
    text: "We stay on call. We fix what breaks, adjust it as your business changes, and keep building the next piece each month, in the order you choose.",
    need: "A quick check-in each month, and a message when something is not right.",
    have: "A system that keeps up with your business, and the people who built it on the other end of the phone.",
  },
];

const faqs = [
  { q: "Do you really work on site?", a: "Yes. The first day is always on site, because the way work really happens is rarely the way it is described on a call. After that we come back as often as the work needs, and handle the rest remotely." },
  { q: "What areas do you cover?", a: "We are based in Brisbane and travel across South East Queensland, including the Gold Coast, Sunshine Coast, Ipswich, Logan and Moreton Bay. For work further away, ask us on the call." },
  { q: "How much of my team's time does it take?", a: "Not much. The owner for an hour on day one and a short session to agree priorities, and time beside the people doing the work while they work as normal. We fit around the business, not the other way round." },
  { q: "Is ten days realistic?", a: "For the first system, yes, because we pick a job that is valuable and safe to start with, and we build on the tools you already have. Bigger pieces are built in stages after that." },
  { q: "What does it cost?", a: "It depends on the scope. We agree the scope and the price with you in writing before any work starts, so there are no surprises. The first 15 minute call is free." },
  { q: "What happens if it breaks?", a: "You tell us and we fix it. We stay on call after launch, and because everything is logged we can usually see what went wrong quickly." },
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHead
        eyebrow="How we work"
        title="We start in your business."
        dim="Not on a video call."
        lede="Big companies get engineers embedded in their teams. We bring that way of working to local businesses: we sit with your team, learn how the work really gets done, and ship a working system in days."
        trail={[{ name: "How we work", path: "/how-we-work" }]}
      >
        <div className="ctas" data-r>
          <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
          <Link className="btn btn-ghost" href="/demo">Try the live demo</Link>
        </div>
      </PageHead>

      <Section tight eyebrow="Why on site" title="The real work" dim="is not on the org chart.">
        <div className="split">
          <div className="co-text" data-r>
            <p>
              Ask an owner how a booking becomes a paid job and you get the tidy version. Watch the person at the front desk for an hour and you see the sticky notes, the second spreadsheet, the text message to check who is free, and the invoice typed in twice.
            </p>
            <p>
              That is where the hours go, and it is where the useful system is. So we start <b>on site</b>, inside your business, the way forward deployed engineers work at large technology companies. We would rather build the right small thing than the wrong big one.
            </p>
          </div>
          <div className="panel" data-r>
            <h3>What we look for on day one</h3>
            <ul>
              <li>Work done the same way every day or every week</li>
              <li>The same details typed into more than one place</li>
              <li>Jobs that only happen when someone remembers</li>
              <li>Questions only the owner can answer</li>
              <li>Tools you already pay for that do not talk to each other</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section eyebrow="The method" title="Four steps." dim="In this order, every time.">
        <Steps />
      </Section>

      <Section tight eyebrow="Step by step" title="What happens," dim="who we need, what you get.">
        <div className="co-method">
          {method.map((m, i) => (
            <article className="co-step" key={m.name} data-r>
              <div>
                <span className="co-when">
                  {i + 1} · {m.when}
                </span>
                <h3>{m.name}</h3>
              </div>
              <div>
                <p>{m.text}</p>
                <dl>
                  <div>
                    <dt>Who we need</dt>
                    <dd>{m.need}</dd>
                  </div>
                  <div>
                    <dt>What you have at the end</dt>
                    <dd>{m.have}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Not a software company" title="Built around you." dim="Not the other way round.">
        <Compare
          them="Software company"
          rows={[
            ["Who adapts", "You adapt to the product", "The system is built around you"],
            ["What you pay for", "A licence fee, every month", "The work, on your own accounts"],
            ["When something breaks", "A support ticket", "The people who built it"],
            ["What gets built next", "A roadmap decided elsewhere", "Your priorities"],
            ["If you leave", "Your data stays on their platform", "You keep the system, code and data"],
          ]}
        />
      </Section>

      <Section tight eyebrow="Not a typical agency" title="Engineers in your business." dim="Not consultants.">
        <Compare
          them="The usual approach"
          rows={[
            ["What you get", "A strategy deck", "A working system"],
            ["Where the work happens", "Video calls", "In your business"],
            ["Time to first result", "A quarter", "10 days"],
            ["Who owns it", "Their platform", "You: your accounts, your code"],
            ["After launch", "Hand over and invoice", "We stay accountable"],
          ]}
        />
      </Section>

      <Section eyebrow="Honestly" title="When we are not" dim="the right fit.">
        <div className="split">
          <div className="co-text" data-r>
            <p>We would rather tell you on the first call than take on work we cannot do well. We are probably not the right fit if:</p>
            <ul className="co-list cross">
              <li>You want an off-the-shelf app you can sign up to today. A good existing product is often the better answer, and we will say so.</li>
              <li>You want a strategy report rather than a working system.</li>
              <li>Nobody in the business can spare an hour on the first day.</li>
              <li>The work you want automated is mostly judgement calls that change every time.</li>
              <li>You need a large team working on a big product full-time. We are a small team on purpose.</li>
            </ul>
          </div>
          <div className="panel" data-r>
            <h3>After launch</h3>
            <ul>
              <li>We stay on call and fix what breaks</li>
              <li>We check in each month and agree the next piece</li>
              <li>We adjust the system as your business changes</li>
              <li>Everything stays on your accounts, so you are never locked in</li>
            </ul>
            <p className="note">If we ever stopped working together, the system keeps running and another developer can take it over.</p>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="Questions" title="How it works," dim="answered.">
        <Faq items={faqs} />
        <div className="ctas co-center" data-r>
          <Link className="btn btn-ghost" href="/faq">All questions</Link>
          <Link className="btn btn-ghost" href="/services">Services</Link>
        </div>
      </Section>

      <Close />
    </>
  );
}
