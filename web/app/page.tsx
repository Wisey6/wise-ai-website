import Image from "next/image";
import Link from "next/link";
import { Cards, Close, Section, Steps } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";

const TITLE = "Wise AI: campaigns and automation built inside your business";

export const metadata = {
  ...pageMeta({
    title: TITLE,
    description:
      "We work inside Brisbane businesses, then build what fits: content and ad campaigns that sound like you, and the automations that run the back end. Then we stay.",
    path: "/",
  }),
  title: { absolute: TITLE },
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
            We work inside your business.
            <br />
            <span className="dim">Build what fits. Keep it current.</span>
          </h1>
          <p className="lede" data-r>
            We learn how your business really runs, then build the marketing that brings work in and the systems that handle it. Made for you, not a product everyone gets. And we
            stay, so it keeps up as things change.
          </p>
          <div className="ctas" data-r>
            <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
            <Link className="btn btn-ghost" href="#avenues">See what we do</Link>
          </div>
        </div>
        <a className="cue" href="#meaning" aria-label="Scroll to what forward deployed means">
          <span>Scroll</span>
          <i />
        </a>
      </section>

      <Section id="meaning" tight eyebrow="What forward deployed means" title="Big companies get engineers in the room." dim="Now you do too.">
        <div className="fde">
          <div data-r>
            <span className="no">1</span>
            <h3>We come to you</h3>
            <p>We start on site, with the people who answer the phone and do the work. Not with a slide deck.</p>
          </div>
          <div data-r>
            <span className="no">2</span>
            <h3>We build what fits</h3>
            <p>Built around how you already work, on your own accounts. Not one piece of software sold to everyone.</p>
          </div>
          <div data-r>
            <span className="no">3</span>
            <h3>We stay</h3>
            <p>We keep it running and keep it up to date, and bring you the next thing worth doing before you have to ask.</p>
          </div>
        </div>
      </Section>

      <Section id="avenues" eyebrow="What we do" title="Two avenues." dim="One way of working.">
        <div className="avenues">
          <Link className="avenue" href="/services/content-and-campaigns" data-r>
            <span className="kicker">01 · Growth</span>
            <h3>Content and campaigns</h3>
            <p>Bring in more of the work you want, with marketing that sounds like you.</p>
            <ul>
              <li>Real ad strategy, built from your values and vision</li>
              <li>Content from your actual business, not generic AI-looking ads</li>
              <li>Campaigns on your own accounts, reported in plain numbers</li>
            </ul>
            <span className="more">How it works →</span>
          </Link>
          <Link className="avenue" href="/services" data-r>
            <span className="kicker">02 · Operations</span>
            <h3>Automations and AI agents</h3>
            <p>Handle the work once it arrives, without the admin eating your week.</p>
            <ul>
              <li>Invoices, reminders and data entry done automatically</li>
              <li>Enquiries answered and jobs booked, day and night</li>
              <li>Custom systems that put your whole business on one screen</li>
            </ul>
            <span className="more">How it works →</span>
          </Link>
        </div>
        <p className="avenues-note" data-r>
          They work best together: the campaign brings the enquiry, the system answers it. Start with either one.
        </p>
      </Section>

      <Section id="how" tight eyebrow="How it goes" title="Four steps." dim="The first result in about ten days.">
        <Steps />
      </Section>

      <Section tight>
        <div className="split">
          <div data-r>
            <span className="eyebrow">Proof</span>
            <h2 className="h-m" style={{ marginTop: 16 }}>
              We don&apos;t sell software. <span className="dim">We build what fits.</span>
            </h2>
            <p>
              SiteWise came out of working inside one concreting business. It runs their jobs, crews and paperwork the way they already worked. It is <b>not for sale</b>. It is what
              this way of working produces.
            </p>
            <div className="ctas">
              <Link className="btn btn-ghost" href="/work/sitewise">See SiteWise</Link>
            </div>
          </div>
          <div className="panel" data-r>
            <span className="tag-real">Real build · concreting</span>
            <h3>SiteWise</h3>
            <ul>
              <li>Jobs, pours and crews planned in one place</li>
              <li>Timesheets from the phone, approved in a tap</li>
              <li>Quotes and client records tied to each job</li>
              <li>An assistant the owner can simply ask</li>
            </ul>
            <p className="note">Built for one business. Not a product we sell.</p>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="See it working" title="See it for yourself." dim="Then talk to us.">
        <Cards
          cols={3}
          items={[
            { href: "/work", kicker: "Case studies", title: "What we have built", text: "Real businesses: what we saw on site, what we built, what changed.", more: "See the work" },
            { href: "/examples", kicker: "Walk-throughs", title: "How it can work for you", text: "Step-by-step examples by industry, such as a missed call becoming a booked job.", more: "Browse examples" },
            { href: "/demo", kicker: "Live demo", title: "Talk to an AI assistant", text: "Chat with a sample assistant taking bookings, right now.", more: "Try the demo" },
          ]}
        />
      </Section>

      <Close />
    </>
  );
}
