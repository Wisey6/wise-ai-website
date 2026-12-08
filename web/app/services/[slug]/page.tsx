import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cards, Close, Faq, PageHead, Section, Steps } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { SERVICE_PAGES, getService } from "@/content/services";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { INDUSTRIES } from "@/lib/site";
import "../../company.css";

type Props = { params: Promise<{ slug: string }> };

// The whole page is chosen by the slug, so there is no shared shell worth prefetching across links.
// Each service page is prerendered at build time; navigations fetch it whole, and unknown slugs get a real 404.
export const instant = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const path = `/services/${s.slug}`;
  const industries = s.industries.map((i) => INDUSTRIES.find((x) => x.slug === i)!).filter(Boolean);

  const related = [
    ...industries.map((i) => ({ href: `/industries/${i.slug}`, kicker: "Industry", title: i.name, text: i.short, more: "How it works" })),
    s.proof,
    ...(s.demo
      ? [{ href: "/demo", kicker: "Live demo", title: "Talk to a sample assistant", text: "Pick an industry and chat with an AI assistant taking bookings and answering questions for an invented business.", more: "Try the demo" }]
      : []),
  ];

  return (
    <>
      <JsonLd data={serviceSchema({ name: s.name, description: s.metaDescription, path })} />
      <PageHead
        eyebrow={`Services · ${s.name}`}
        title={s.title}
        dim={s.dim}
        lede={s.lede}
        trail={[
          { name: "Services", path: "/services" },
          { name: s.name, path },
        ]}
      >
        <div className="ctas" data-r>
          <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
          <Link className="btn btn-ghost" href="/demo">Try the live demo</Link>
        </div>
      </PageHead>

      <Section tight eyebrow="What it is" title={`${s.name},`} dim="in plain terms.">
        <div className="co-text" data-r>
          <p>{s.what}</p>
        </div>
      </Section>

      <Section eyebrow="What it takes off your plate" title="The everyday problems" dim="it removes.">
        <Cards cols={3} items={s.problems} />
      </Section>

      <Section tight eyebrow="What we build" title="What we build" dim="for you.">
        <Cards cols={3} items={s.builds} />
      </Section>

      <Section eyebrow="Worked example" title="How it can work," dim="step by step.">
        <div className="co-ex" data-r>
          <span className="tag-example">Example</span>
          <h3>{s.example.business}</h3>
          <p className="co-ex-intro">{s.example.intro}</p>
          <ol className="co-flow">
            {s.example.steps.map((st) => (
              <li key={st.label}>
                <b>{st.label}</b>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
          <p className="co-note">{s.example.note}</p>
        </div>
      </Section>

      <Section tight eyebrow="How it is delivered" title="On site first." dim="Live in days.">
        <Steps />
        <div className="ctas co-center" data-r>
          <Link className="btn btn-ghost" href="/how-we-work">See the full method</Link>
        </div>
      </Section>

      <Section eyebrow="What you keep" title="It is yours." dim="All of it.">
        <div className="split">
          <div data-r>
            <div className="co-text">
              <p>We are not selling software. We build the system around your business, on your own accounts, and what we write for your business is yours, as set out in our written agreement.</p>
            </div>
            <ul className="co-list">
              {s.keeps.map((k) => (
                <li key={k} dangerouslySetInnerHTML={{ __html: k }} />
              ))}
            </ul>
          </div>
          <div className="panel" data-r>
            <h3>After launch</h3>
            <ul>
              <li>We stay on call and fix what breaks</li>
              <li>We keep building the next piece each month, at your pace</li>
              <li>You talk to the people who built it, not a ticket queue</li>
            </ul>
            <p className="note">If we ever stopped working together, the system keeps running on your accounts and another developer can take it over.</p>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="Questions" title="Common questions." dim="Straight answers.">
        <Faq items={s.faqs} />
      </Section>

      <Section eyebrow="Keep exploring" title="See it in" dim="your kind of business.">
        <Cards cols={s.demo ? 4 : 3} items={related} />
      </Section>

      <Close />
    </>
  );
}
