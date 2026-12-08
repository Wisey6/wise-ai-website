import Link from "next/link";
import { Cards, Close, PageHead, Section, Steps } from "@/components/blocks";
import { SERVICE_PAGES } from "@/content/services";
import { pageMeta } from "@/lib/meta";
import { AVENUES, SERVICES } from "@/lib/site";
import "../company.css";

export const metadata = pageMeta({
  title: "Services: campaigns, automations and AI agents",
  description:
    "What Wise AI does for Brisbane businesses: content and ad campaigns that bring the work in, and automations, AI agents and systems that handle it once it arrives.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHead
        eyebrow="Services"
        title="Two avenues."
        dim="One way of working."
        lede="Growth brings the work in. Operations handles it once it arrives. Both start the same way: we spend time inside your business, then build what fits it, on your own accounts."
        trail={[{ name: "Services", path: "/services" }]}
      >
        <div className="ctas" data-r>
          <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
          <Link className="btn btn-ghost" href="/demo">Try the live demo</Link>
        </div>
      </PageHead>

      {AVENUES.map((a, n) => {
        const list = SERVICES.filter((s) => s.avenue === a.key);
        return (
          <Section tight key={a.key} eyebrow={`Avenue 0${n + 1}`} title={`${a.name}.`} dim={a.line}>
            <Cards
              cols={list.length === 1 ? 2 : 3}
              items={list.map((s) => {
                const page = SERVICE_PAGES.find((p) => p.slug === s.slug)!;
                return { href: `/services/${s.slug}`, kicker: s.short, title: s.name, text: page.lede, more: "How it works" };
              })}
            />
          </Section>
        );
      })}

      <Section eyebrow="Where to start" title="Start where it hurts." dim="Add the rest later.">
        <div className="split">
          <div className="co-text" data-r>
            <p>
              <b>Content and campaigns</b> bring in more of the work you want, with a strategy and content built from your real business.
            </p>
            <p>
              <b>Automations</b> take one repeated job off your plate: the invoice reminder, the booking confirmation, the timesheet that gets typed in twice. They are the quickest win and the lowest risk.
            </p>
            <p>
              <b>AI agents</b> handle the conversations: enquiries, bookings and follow-ups, at any hour, inside your own tools, with a person in charge of anything that matters.
            </p>
            <p>
              <b>A business operating system</b> connects everything you run on into one live screen you can ask questions of. It is usually built in stages, from the automations and agents underneath it.
            </p>
            <p>You do not need to pick one before we meet. On the first day on site we work out which jobs are eating the most hours, and start there.</p>
          </div>
          <div className="panel" data-r>
            <span className="tag-real">Real build · concreting</span>
            <h3>Sometimes it is a whole app</h3>
            <ul>
              <li>Jobs, pours and crews planned in one place</li>
              <li>Timesheets from the phone, approved in a tap</li>
              <li>Quotes and client records tied to each job</li>
              <li>An assistant the owner can simply ask</li>
            </ul>
            <p className="note">SiteWise was built for one concreting business, around how its crews already work. It is an example of what working this way produces, not a product we sell.</p>
            <div className="ctas" style={{ marginTop: 16 }}>
              <Link className="btn btn-ghost" href="/work/sitewise">See the SiteWise example</Link>
            </div>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="How every service is delivered" title="Same method." dim="Every time.">
        <Steps />
        <div className="ctas co-center" data-r>
          <Link className="btn btn-ghost" href="/how-we-work">How we work</Link>
          <Link className="btn btn-ghost" href="/work">See the work</Link>
        </div>
      </Section>

      <Close />
    </>
  );
}
