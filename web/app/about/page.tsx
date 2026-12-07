import Image from "next/image";
import Link from "next/link";
import { Cards, Close, PageHead, Section } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import "../company.css";

export const metadata = pageMeta({
  title: "About Wise AI: Brisbane, on site, accountable",
  description:
    "Wise AI is a small Brisbane team led by founder Tyler Wise. We work inside local businesses, build on your own accounts, and stay accountable after launch.",
  path: "/about",
});

const principles = [
  { kicker: "01", title: "On site", text: "We start in your business, beside the people doing the work, because that is where the real problems are. Not on a video call, and not from a questionnaire." },
  { kicker: "02", title: "Your accounts", text: "Everything we build runs on accounts you own: the database, the code, the logins. You are never locked into a platform of ours." },
  { kicker: "03", title: "Accurate, with a person signing off", text: "We build for accuracy first. Where a mistake would cost money or trust, a person approves before anything is sent or spent." },
  { kicker: "04", title: "Accountable after launch", text: "We do not hand over and walk away. We stay on call, fix what breaks, and keep building the next piece." },
];

export default function AboutPage() {
  return (
    <>
      <PageHead
        eyebrow="About"
        title="Local. Small on purpose."
        dim="And in the room."
        lede="Wise AI is a Brisbane business that builds automations, AI agents and custom systems for local businesses, working from inside them."
        trail={[{ name: "About", path: "/about" }]}
      />

      <section className="sec tight">
        <div className="wrap about">
          <figure data-r>
            <Image src="/about-tyler.jpg" alt="Tyler Wise, founder of Wise AI" width={1000} height={1000} sizes="(max-width: 860px) 260px, 40vw" priority />
          </figure>
          <div>
            <span className="eyebrow" data-r>Founder</span>
            <h2 className="h-l" data-r>
              Tyler Wise. <span className="dim">Brisbane.</span>
            </h2>
            <p data-r>
              Tyler founded Wise AI to give local businesses the kind of help big companies take for granted: <b>engineers who sit with your team</b>, learn how the work really gets done, and build the system that fits it.
            </p>
            <p data-r>
              We are a small team on purpose. The people you meet on day one are the people who build your system and answer the phone after it goes live.
            </p>
            <div className="facts" data-r>
              <span>Brisbane</span>
              <span>South East Queensland</span>
              <span>On site</span>
            </div>
            {/* TODO(owner): second team member photo and one line */}
          </div>
        </div>
      </section>

      <Section eyebrow="Why we work this way" title="The leg up" dim="big companies already have.">
        <div className="split">
          <div className="co-text" data-r>
            <p>
              Large technology companies have a way of working called <b>forward deployed</b> engineering: instead of selling a product and leaving, they put engineers inside a customer&apos;s team to build what that customer actually needs.
            </p>
            <p>
              Most local businesses never get that. They get software that asks them to change how they work, or an agency that sends a strategy deck and an invoice. We bring the forward deployed way of working to a plumber, a clinic, a venue or an accounting practice in South East Queensland.
            </p>
            <p>
              It suits local businesses because the hours are lost in the details: a booking system that does not talk to the accounts, a roster built by text message, a quote nobody followed up. Those details only show up when you are in the room.
            </p>
          </div>
          <div className="panel" data-r>
            <h3>What we are not</h3>
            <ul>
              <li>A software company selling a licence</li>
              <li>An agency that hands over and invoices</li>
              <li>A platform that holds your data</li>
              <li>A call centre or a ticket queue</li>
            </ul>
            <p className="note">Custom apps like SiteWise, built for one concreting business, are examples of what this way of working produces. They are not products we sell.</p>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="Principles" title="Four things" dim="we do not bend on.">
        <Cards cols={4} items={principles} />
      </Section>

      <Section eyebrow="The details" title="Who you are" dim="dealing with.">
        <div className="co-text" data-r>
          <p>
            Wise AI is operated by Tyler Wise ({SITE.legalName}, ABN {SITE.abn}), based in Brisbane, Queensland. We travel across South East Queensland, including the Gold Coast, Sunshine Coast, Ipswich, Logan and Moreton Bay.
          </p>
          <p>
            Email <a href={`mailto:${SITE.email}`} style={{ color: "var(--ink)", fontWeight: 600, textDecoration: "underline" }}>{SITE.email}</a>, or book a 15 minute call.
          </p>
        </div>
        <div className="ctas" style={{ marginTop: 32 }} data-r>
          <Link className="btn btn-ghost" href="/how-we-work">How we work</Link>
          <Link className="btn btn-ghost" href="/work">See the work</Link>
          <Link className="btn btn-ghost" href="/stack">What we build on</Link>
        </div>
      </Section>

      <Close />
    </>
  );
}
