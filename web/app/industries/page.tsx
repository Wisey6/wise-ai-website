import Link from "next/link";
import { Cards, Close, PageHead, Section, Steps } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { INDUSTRY_PAGES } from "@/content/industries";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { INDUSTRIES } from "@/lib/site";
import "../sectors.css";

const description =
  "How Wise AI works with trades, venues and hospitality, clinics and allied health, and professional services firms across Brisbane and South East Queensland.";

export const metadata = pageMeta({ title: "Industries we work with", description, path: "/industries" });

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "AI, automation and custom systems for local businesses", description, path: "/industries" })} />
      <PageHead
        eyebrow="Industries"
        title="Built around your trade."
        dim="Not a template."
        lede="We do not bring a product and ask you to fit it. We spend a day inside your business first, so what we build follows how your work already moves. We focus on four kinds of business."
        trail={[{ name: "Industries", path: "/industries" }]}
      />

      <Section tight>
        <Cards
          cols={2}
          items={INDUSTRY_PAGES.map((p) => {
            const ind = INDUSTRIES.find((i) => i.slug === p.slug)!;
            return { href: `/industries/${p.slug}`, kicker: ind.short, title: ind.name, text: p.summary, more: `See how it works for ${ind.name.toLowerCase()}` };
          })}
        />
        <p className="sx-note" data-r>
          <span className="tag-example">Example</span>
          <span>
            Want to see it step by step first? The <Link href="/examples">examples gallery</Link> walks through sixteen everyday moments, four for each industry, from the
            first message to what you see at the end.
          </span>
        </p>
      </Section>

      <Section eyebrow="Whatever the industry" title="The same way of working." dim="A different result each time.">
        <Steps />
      </Section>

      <Section tight eyebrow="Not on the list?" title="If it runs on calls, bookings and invoices," dim="we can probably help.">
        <div className="prose left" data-r>
          <p>
            Workshops, transport businesses, childcare centres, retailers and many others share the same patterns: enquiries to answer, jobs or bookings to manage, people to
            roster and money to chase. On a 15 minute call we will ask how your week runs and tell you plainly whether we are a fit.
          </p>
          <p>
            For real projects rather than examples, see <Link href="/work">our work</Link>, including <Link href="/work/sitewise">SiteWise</Link>, built for one
            concreting business and not for sale.
          </p>
        </div>
      </Section>

      <Close />
    </>
  );
}
