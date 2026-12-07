import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Close, PageHead, Section } from "@/components/blocks";
import { CASE_STUDIES, getCaseStudy, type CaseStudy } from "@/content/work";
import { pageMeta } from "@/lib/meta";
import "../../reading.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return pageMeta({ title: c.metaTitle, description: c.metaDescription, path: `/work/${c.slug}`, type: "article" });
}

/** A drawn job card standing in for a screenshot. Clearly labelled, invented details. */
function SiteWiseIllustration() {
  return (
    <div className="wk-illo" role="img" aria-label="Illustration of a SiteWise job card: a job with its pour, crew, timesheets waiting for approval, a nudge and an ask box. Not a screenshot; the details are invented.">
      <span className="tag-example">Illustration</span>
      <div className="jc" aria-hidden="true">
        <div className="jc-top">
          <div>
            <b>Driveway and side path</b>
            <span>Residential job · example details</span>
          </div>
          <span className="pill">Pour booked</span>
        </div>
        <dl>
          <dt>Pour</dt>
          <dd>Thursday, early start</dd>
          <dt>Crew</dt>
          <dd>Crew B, on site from 6am</dd>
          <dt>Timesheets</dt>
          <dd>2 waiting for approval</dd>
          <dt>Quote</dt>
          <dd>Draft, ready to check</dd>
        </dl>
        <div className="nudge">
          <i />
          Pump not confirmed for Thursday yet.
        </div>
        <div className="ask">Ask: who is free on Friday?</div>
      </div>
      <p className="cap">An illustration of the kind of job card the app shows, not a screenshot. Details are invented.</p>
    </div>
  );
}

function Media({ c }: { c: CaseStudy }) {
  if (c.shot) {
    const tall = c.shot.height > c.shot.width;
    return (
      <figure className={`wk-media${tall ? " narrow" : ""}`} data-r>
        <div className="shot">
          <Image src={c.shot.src} alt={c.shot.alt} width={c.shot.width} height={c.shot.height} sizes={tall ? "460px" : "(max-width: 1180px) 100vw, 1100px"} priority />
        </div>
        <figcaption>{c.shot.caption}</figcaption>
      </figure>
    );
  }
  if (c.slug === "sitewise") {
    return (
      <div data-r>
        {/* TODO(owner): real numbers and screenshots for SiteWise */}
        <SiteWiseIllustration />
      </div>
    );
  }
  return null;
}

// Every slug is prerendered by generateStaticParams. The page reads its slug at the top so an
// unknown slug returns a real 404; that means it cannot share one prefetch shell across links.
export const instant = false;

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const arc: [string, string][] = [
    ["Before", c.arc.before],
    [c.arc.sawLabel ?? "What we saw on site", c.arc.saw],
    ["What we built", c.arc.built],
    ["What changed", c.arc.changed],
  ];
  const more = CASE_STUDIES.filter((o) => o.slug !== c.slug).slice(0, 3);

  return (
    <>
      <PageHead eyebrow={c.kicker} title={c.title} dim={c.dim} lede={c.lede} trail={[{ name: "Work", path: "/work" }, { name: c.name, path: `/work/${c.slug}` }]}>
        {c.notProduct && (
          <p className="wk-note" data-r>
            <b>Built for one business, not sold.</b> SiteWise was built for one concreting business and is not a product we sell. What we sell is the way of working that
            produced it: time inside your business, then a system built around how your work really runs.
          </p>
        )}
        <div className="ctas" data-r>
          <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
          <Link className="btn btn-ghost" href="/demo">Try the live demo</Link>
        </div>
      </PageHead>

      <section className="sec tight" aria-label={c.shot ? "Screenshot" : "Illustration"}>
        <div className="wrap">
          <Media c={c} />
        </div>
      </section>

      <Section eyebrow="The story" title="Before and after." dim="In plain words.">
        <div className="arc-wrap">
          <div className="arc">
            {arc.map(([label, text]) => (
              <div key={label} data-r>
                <b>{label}</b>
                <p>{text}</p>
              </div>
            ))}
          </div>
          {c.slug === "sitewise" && <>{/* TODO(owner): real numbers and screenshots for SiteWise */}</>}
          {c.stats && (
            <div className="statrow" data-r>
              {c.stats.map((s) => (
                <div key={s.value}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </Section>

      <Section eyebrow={c.notProduct ? "Features" : "Modules"} title={c.modulesTitle} dim={c.modulesDim}>
        <div className="wk-mods">
          {c.modules.map((m) => (
            <div className="wk-mod" key={m.name} data-r>
              <h3>
                {m.name}
                {m.status && <span className="wk-live">{m.status}</span>}
              </h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tight>
        <div className="split" style={{ alignItems: "start" }}>
          <div className="panel" data-r>
            <span className="eyebrow">What the client owns</span>
            <ul>
              {c.owns.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            {c.notProduct ? (
              <p className="note">
                SiteWise is shown here as proof of what working inside a business produces. It is not for sale. If you want something like it, we start the same way: on
                site, learning how your work runs.
              </p>
            ) : (
              <p className="note">Everything we build is live on the client&apos;s own accounts, and we stay accountable for it after launch.</p>
            )}
          </div>
          <div data-r>
            <span className="eyebrow">Related</span>
            <h2 className="h-m" style={{ marginTop: 16 }}>
              Want this for your business? <span className="dim">Start here.</span>
            </h2>
            <ul className="wk-links">
              <li>
                <Link href={c.service.href}>
                  <span>
                    {c.service.label}
                    <small>The service behind this build</small>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
              {c.industry && (
                <li>
                  <Link href={c.industry.href}>
                    <span>
                      {c.industry.label}
                      <small>How we work in this industry</small>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              )}
              <li>
                <Link href="/how-we-work">
                  <span>
                    How we work
                    <small>On site, map, ship, run</small>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
              <li>
                <Link href="/book">
                  <span>
                    Book a 15 minute call
                    <small>Tell us how your week really runs</small>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section tight eyebrow="More work" title="Other builds." dim="Same way of working.">
        <div className="wk-grid">
          {more.map((o) => (
            <Link className="wk-card" href={`/work/${o.slug}`} key={o.slug} data-r>
              <div className="bd">
                <span className="kicker">{o.kicker}</span>
                <h3>{o.name}</h3>
                <p>{o.summary}</p>
                <span className="more">Read the case study →</span>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Close />
    </>
  );
}
