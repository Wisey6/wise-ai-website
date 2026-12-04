import Image from "next/image";
import Link from "next/link";
import { Cards, Close, Compare, Section, Steps } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import { INDUSTRIES } from "@/lib/site";

export const metadata = {
  ...pageMeta({
    title: "Wise AI: we build it inside your business | AI and automation, Brisbane",
    description:
      "We work inside Brisbane businesses, learn how the work really gets done, then build the automations, AI agents and custom systems that fit it. On your accounts, and we stay until it runs.",
    path: "/",
  }),
  title: { absolute: "Wise AI: we build it inside your business | AI and automation, Brisbane" },
};

export default function Home() {
  return (
    <>
      <section className="hero" id="top">
        <span className="eyebrow" data-r>Forward deployed engineering · Brisbane</span>
        <div className="owl-stage" data-r aria-hidden="true">
          <Image className="owl" src="/hero-owl.webp" alt="" width={1024} height={1024} priority />
        </div>
        <div className="hero-copy">
          <h1 className="h-xl" data-r>
            We build it inside your business.
            <br />
            <span className="dim">And stay until it runs.</span>
          </h1>
          <p className="lede" data-r>
            No decks. No hand over and walk away. We sit with your team, connect the tools you already run on, and ship a working system in days, not quarters.
          </p>
          <div className="ctas" data-r>
            <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
            <Link className="btn btn-ghost" href="/how-we-work">See how we work</Link>
          </div>
        </div>
        <a className="cue" href="#how" aria-label="Scroll to how we work">
          <span>Scroll</span>
          <i />
        </a>
      </section>

      <section className="sec" style={{ padding: 0 }} aria-label="At a glance">
        <div className="proofbar">
          <div data-r><b>10 days</b><span>from first visit to a live system</span></div>
          <div data-r><b>Your accounts</b><span>you own the code, data and logins</span></div>
          <div data-r><b>On call</b><span>we stay accountable after launch</span></div>
        </div>
      </section>

      <Section id="how" eyebrow="How we work" title="Engineers in your business." dim="Not consultants.">
        <Steps />
        <Compare
          them="Typical AI agency"
          rows={[
            ["What you get", "A strategy deck", "A working system"],
            ["Where the work happens", "Video calls", "In your business"],
            ["Time to first result", "A quarter", "10 days"],
            ["Who owns it", "Their platform", "You: your accounts, your code"],
            ["After launch", "Hand over and invoice", "We stay accountable"],
          ]}
        />
      </Section>

      <Section tight>
        <div className="split">
          <div data-r>
            <span className="eyebrow">What we are not</span>
            <h2 className="h-m" style={{ marginTop: 16 }}>
              We don&apos;t sell software. <span className="dim">We build what fits.</span>
            </h2>
            <p>
              Off-the-shelf software asks you to change how you work to suit it. We do the opposite. We learn how your jobs, bookings and paperwork really move, then build the
              system around that, <b>on your own accounts</b>.
            </p>
            <p>
              Sometimes that is one automation. Sometimes it is a whole app. Either way it is yours, and it is built for one business: yours.
            </p>
            <div className="ctas">
              <Link className="btn btn-ghost" href="/work/sitewise">See the SiteWise example</Link>
            </div>
          </div>
          <div className="panel" data-r>
            <span className="tag-example">Real build · concreting</span>
            <h3>SiteWise</h3>
            <ul>
              <li>Jobs, pours and crews planned in one place</li>
              <li>Timesheets from the phone, approved in a tap</li>
              <li>Quotes and client records tied to each job</li>
              <li>An assistant the owner can simply ask</li>
            </ul>
            <p className="note">Built for one concreting business, around how its crews already work. It is an example of what working this way produces, not a product we sell.</p>
          </div>
        </div>
      </Section>

      <Section id="services" eyebrow="What we build" title="From one task to" dim="your whole operation.">
        <div className="ladder">
          <Link className="tier" href="/services/automations" data-r>
            <span className="no">01</span>
            <h3>Automations</h3>
            <p className="ex">Invoice chasing · reminders · data entry</p>
            <div className="tv">
              <div className="flow">
                <div className="n bad"><b>Invoice #1039</b>7 days overdue</div>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                <div className="n ok"><b>Reminder sent</b>automatically</div>
              </div>
            </div>
          </Link>
          <Link className="tier" href="/services/ai-agents" data-r>
            <span className="no">02</span>
            <h3>AI agents</h3>
            <p className="ex">Enquiries · bookings · follow-ups, 24/7</p>
            <div className="tv">
              <div className="mini-chat">
                <div className="b c">Any lanes free Friday night for 6?</div>
                <div className="b a">Yes, 7pm on lane 4. Booked and confirmed.</div>
                <div className="meta"><span>Trades · clinics · venues · offices</span><b>● 9:47pm</b></div>
              </div>
            </div>
          </Link>
          <Link className="tier" href="/services/business-operating-system" data-r>
            <span className="flag">Flagship</span>
            <span className="no">03</span>
            <h3>Business operating system</h3>
            <p className="ex">Everything connected · live · one screen</p>
            <div className="tv">
              <div className="minidash">
                <div className="row">
                  <div className="c"><i /><u style={{ width: "70%", background: "#2563EB" }} /></div>
                  <div className="c"><i /><u style={{ width: "55%", background: "#0D9488" }} /></div>
                  <div className="c"><i /><u style={{ width: "80%", background: "#7C3AED" }} /></div>
                </div>
                <div className="row">
                  <div className="c"><i /><u style={{ width: "62%", background: "#D97706" }} /></div>
                  <div className="c"><i /><u style={{ width: "30%", background: "#E11D48" }} /></div>
                  <div className="c"><i /><u style={{ width: "74%", background: "#16A34A" }} /></div>
                </div>
                <div className="ask">Ask anything about your business</div>
              </div>
            </div>
          </Link>
        </div>
      </Section>

      <Section tight eyebrow="Who we work with" title="Built around your trade." dim="Not a template.">
        <Cards
          cols={4}
          items={INDUSTRIES.map((i) => ({ href: `/industries/${i.slug}`, title: i.name, text: i.short, more: "How it works" }))}
        />
      </Section>

      <Section eyebrow="Real examples" title="See how it can work." dim="Then try it.">
        <Cards
          cols={3}
          items={[
            { href: "/work", kicker: "Case studies", title: "What we have built", text: "Real businesses, before and after: what we saw on site, what we built, and what changed.", more: "See the work" },
            { href: "/examples", kicker: "Walk-throughs", title: "How it can work for you", text: "Short step-by-step examples by industry: a missed call becomes a booked job, an enquiry becomes a paid deposit.", more: "Browse examples" },
            { href: "/demo", kicker: "Live demo", title: "Talk to an AI assistant", text: "Pick an industry and chat with a sample assistant taking bookings and answering questions, right now.", more: "Try the demo" },
          ]}
        />
      </Section>

      <section className="sec tight" id="about">
        <div className="wrap about">
          <figure data-r>
            <Image src="/about-tyler.jpg" alt="Tyler Wise, founder of Wise AI" width={1000} height={1000} sizes="(max-width: 860px) 100vw, 40vw" />
          </figure>
          <div>
            <span className="eyebrow" data-r>Who builds it</span>
            <h2 className="h-l" data-r>
              Local. <span className="dim">And in the room.</span>
            </h2>
            <p data-r>
              We work the way forward deployed engineers do at the big technology companies: <b>on site, inside your systems, and accountable for the result</b>. Large companies
              get engineers embedded in their teams. We bring the same leg up to local businesses.
            </p>
            <p data-r>You keep running the business. We make the technology earn its keep.</p>
            <div className="facts" data-r>
              <span>On site</span>
              <span>In your systems</span>
              <span>Accountable</span>
            </div>
            <div className="ctas" data-r style={{ marginTop: 24 }}>
              <Link className="btn btn-ghost" href="/about">About Wise AI</Link>
            </div>
          </div>
        </div>
      </section>

      <Close />
    </>
  );
}
