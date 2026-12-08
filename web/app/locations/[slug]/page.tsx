import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Close, Faq, PageHead, Section } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { Walkthrough } from "@/components/Walkthrough";
import { exampleBySlug } from "@/content/examples";
import { LOCATION_PAGES, locationBySlug } from "@/content/locations";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { INDUSTRIES, LOCATIONS, SERVICES } from "@/lib/site";
import "../../sectors.css";

type Props = { params: Promise<{ slug: string }> };

// Every slug is prerendered from our own data; the whole page depends on it, so a shared shell would be empty.
export const instant = false;

export function generateStaticParams() {
  return LOCATION_PAGES.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = locationBySlug(slug);
  if (!page) return {};
  return pageMeta({ title: page.metaTitle, description: page.description, path: `/locations/${slug}` });
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const page = locationBySlug(slug);
  const loc = LOCATIONS.find((l) => l.slug === slug);
  if (!page || !loc) notFound();

  const path = `/locations/${slug}`;
  const inPlace = loc.name.endsWith("Coast") ? `on the ${loc.name}` : `in ${loc.name}`;
  const thePlace = loc.name.endsWith("Coast") ? `the ${loc.name}` : loc.name;
  const service = SERVICES.find((s) => s.slug === page.service)!;
  const examples = page.examples.map(exampleBySlug).filter((e) => e !== undefined);

  return (
    <>
      <JsonLd
        data={serviceSchema({ name: `AI, automation and custom systems in ${loc.name}`, description: page.description, path, areaServed: loc.name })}
      />
      <PageHead
        eyebrow={`Locations · ${loc.name}`}
        title={page.title}
        dim={page.dim}
        lede={page.lede}
        trail={[
          { name: "Locations", path: "/locations" },
          { name: loc.name, path },
        ]}
      >
        <div className="ctas" data-r>
          <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
          <Link className="btn btn-ghost" href="/demo">Try the live demo</Link>
        </div>
      </PageHead>

      <section className="sec tight">
        <div className="wrap sx-loc">
          <div className="prose" data-r>
            {page.sections.map((s) => (
              <div key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            ))}
          </div>
          <aside className="sx-aside" aria-label={`Where we would start ${inPlace}`}>
            <div className="panel" data-r>
              <h2>Where we would start {inPlace}</h2>
              <ul className="sx-fit">
                {page.fit.map((f) => {
                  const ind = INDUSTRIES.find((i) => i.slug === f.industry)!;
                  return (
                    <li key={f.industry}>
                      <Link href={`/industries/${ind.slug}`}>
                        <b>{ind.name}</b>
                        <span>{f.why}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="panel" data-r>
              <h2>See it for real</h2>
              <ul className="sx-fit">
                <li>
                  <Link href={page.proof.href}>
                    <b>Case study</b>
                    <span>{page.proof.label}</span>
                  </Link>
                </li>
                <li>
                  <Link href={`/services/${service.slug}`}>
                    <b>{service.name}</b>
                    <span>{service.short}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <Section tight eyebrow="How it can work" title={`Two examples for ${thePlace}.`} dim="Step by step.">
        <div className="wt-grid">
          {examples.map((ex) => (
            <Walkthrough ex={ex} key={ex.slug} />
          ))}
        </div>
        <p className="sx-more" data-r>
          <Link className="btn btn-ghost" href="/examples">See every example</Link>
        </p>
      </Section>

      <Section tight eyebrow="Questions" title={`Working with us ${inPlace}.`} dim="Answered plainly.">
        <Faq items={page.faqs} />
      </Section>

      <Close />
    </>
  );
}
