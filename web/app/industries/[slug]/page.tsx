import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cards, Close, Faq, PageHead, Section } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Walkthrough } from "@/components/Walkthrough";
import { exampleBySlug } from "@/content/examples";
import { INDUSTRY_PAGES, industryBySlug } from "@/content/industries";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { INDUSTRIES, SERVICES } from "@/lib/site";
import "../../sectors.css";

type Props = { params: Promise<{ slug: string }> };

// Every slug is prerendered from our own data; the whole page depends on it, so a shared shell would be empty.
export const instant = false;

export function generateStaticParams() {
  return INDUSTRY_PAGES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = industryBySlug(slug);
  if (!page) return {};
  return pageMeta({ title: page.metaTitle, description: page.description, path: `/industries/${slug}` });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const page = industryBySlug(slug);
  const ind = INDUSTRIES.find((i) => i.slug === slug);
  if (!page || !ind) notFound();

  const path = `/industries/${slug}`;
  const examples = page.examples.map(exampleBySlug).filter((e) => e !== undefined);

  return (
    <>
      <JsonLd data={serviceSchema({ name: page.schemaName, description: page.description, path })} />
      <PageHead
        eyebrow={`Industries · ${ind.name}`}
        title={page.title}
        dim={page.dim}
        lede={page.lede}
        trail={[
          { name: "Industries", path: "/industries" },
          { name: ind.name, path },
        ]}
      >
        <div className="ctas" data-r>
          <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
          <Link className="btn btn-ghost" href="/demo">Try the live demo</Link>
        </div>
      </PageHead>

      <Section eyebrow="The week" title="Sound familiar?" dim="It usually does.">
        <div className="sx-week">
          <ul className="sx-pains" data-r>
            {page.week.map((w) => (
              <li key={w.line}>
                {w.line}
                <span>{w.aside}</span>
              </li>
            ))}
          </ul>
          <div className="panel" data-r>
            <span className="eyebrow">Day one, on site</span>
            <h3 style={{ marginTop: 12 }}>What we look for when we sit in</h3>
            <ul>
              {page.lookFor.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p>{page.lookForNote}</p>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="How it can work" title="Three everyday moments." dim="Step by step.">
        <div className="wt-grid c3">
          {examples.map((ex) => (
            <Walkthrough ex={ex} key={ex.slug} showIndustry={false} />
          ))}
        </div>
        <p className="sx-more" data-r>
          <Link className="btn btn-ghost" href={`/examples#${slug}`}>See every example</Link>
        </p>
      </Section>

      <Section tight eyebrow="What we build" title="Three ways in." dim="Start with one.">
        <Cards
          cols={3}
          items={page.builds.map((b) => ({
            href: `/services/${b.service}`,
            kicker: SERVICES.find((s) => s.slug === b.service)?.name,
            title: b.title,
            text: b.text,
            more: "How this service works",
          }))}
        />
      </Section>

      <Section tight>
        <div className="split">
          <div data-r>
            <span className="eyebrow">{slug === "trades" ? "A custom build" : "Real work"}</span>
            <h2 className="h-m">
              {slug === "trades" ? (
                <>
                  Built for one business. <span className="dim">Not for sale.</span>
                </>
              ) : (
                <>
                  Not an example. <span className="dim">A real build.</span>
                </>
              )}
            </h2>
            <p>{page.proof.text}</p>
            <div className="ctas">
              <Link className="btn btn-ghost" href={page.proof.href}>{page.proof.cta}</Link>
            </div>
          </div>
          <div className="panel" data-r>
            <span className="tag-example">{page.proof.kicker}</span>
            <h3>{page.proof.title}</h3>
            <ul>
              {page.proof.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="note">{page.proof.note}</p>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="Questions" title="Common questions." dim="Answered plainly.">
        <Faq items={page.faqs} />
      </Section>

      <Close />
    </>
  );
}
