import Image from "next/image";
import Link from "next/link";
import { Close, PageHead, Section } from "@/components/blocks";
import { CASE_STUDIES, getCaseStudy } from "@/content/work";
import { pageMeta } from "@/lib/meta";
import "../reading.css";

export const metadata = pageMeta({
  title: "Work: real builds for real businesses",
  description:
    "Anonymous case studies: a custom app for a concreting business, a venue operating system, a practice website, a sticker studio and an automatic quote generator.",
  path: "/work",
});

export default function WorkPage() {
  const sitewise = getCaseStudy("sitewise")!;
  const venue = getCaseStudy("venue-operating-system")!;
  const rest = CASE_STUDIES.filter((c) => c.slug !== "sitewise" && c.slug !== "venue-operating-system");

  return (
    <>
      <PageHead
        eyebrow="Work"
        title="Real builds. Real businesses."
        dim="Before and after."
        lede="Every one is live, on the client's own accounts, doing real work. Each case study follows the same shape: what the business did before, what we saw, what we built and what changed. All clients stay anonymous."
        trail={[{ name: "Work", path: "/work" }]}
      />

      <Section tight>
        <article className="wk-feature">
          <div data-r>
            <span className="eyebrow">{sitewise.kicker}</span>
            <h2 className="h-m">
              {sitewise.title} <span className="dim">{sitewise.dim}</span>
            </h2>
            <p>
              Project and crew management that came out of working inside one concreting business. It was built for that business and is not a product we sell. What we
              sell is the way of working that produced it.
            </p>
            <div className="ctas">
              <Link className="btn btn-primary" href={`/work/${sitewise.slug}`}>Read the SiteWise case study</Link>
            </div>
          </div>
          <div className="panel" data-r>
            <span className="tag-example">Real build · concreting</span>
            <h3>What it covers</h3>
            <ul>
              <li>Jobs, pours, crews and rostering</li>
              <li>Timesheets from the phone, with an approval queue</li>
              <li>Clients, draft quotes, documents and invoicing</li>
              <li>A schedule, who&apos;s on now, and nudges for what needs attention</li>
              <li>An assistant the owner can ask</li>
            </ul>
            <p className="note">Built for one business, around how its crews already work. Not sold off the shelf.</p>
          </div>
        </article>

        <article className="wk-feature">
          <div data-r>
            <span className="eyebrow">{venue.kicker}</span>
            <h2 className="h-m">
              {venue.title} <span className="dim">{venue.dim}</span>
            </h2>
            <p>{venue.summary}</p>
            <div className="statrow">
              {venue.stats?.slice(0, 2).map((s) => (
                <div key={s.value}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="ctas">
              <Link className="btn btn-primary" href={`/work/${venue.slug}`}>Read the venue case study</Link>
            </div>
          </div>
          {venue.shot && (
            <figure className="wk-media" data-r>
              <div className="shot">
                <Image src={venue.shot.src} alt={venue.shot.alt} width={venue.shot.width} height={venue.shot.height} sizes="(max-width: 860px) 100vw, 600px" priority />
              </div>
              <figcaption>{venue.shot.caption}</figcaption>
            </figure>
          )}
        </article>
      </Section>

      <Section tight eyebrow="Websites and tools" title="Smaller builds." dim="Same care.">
        <div className="wk-grid">
          {rest.map((c) => (
            <Link className="wk-card" href={`/work/${c.slug}`} key={c.slug} data-r>
              {c.shot && (
                <div className="th">
                  <Image src={c.shot.src} alt={c.shot.alt} width={c.shot.width} height={c.shot.height} sizes="(max-width: 560px) 100vw, (max-width: 860px) 50vw, 380px" />
                </div>
              )}
              <div className="bd">
                <span className="kicker">{c.kicker}</span>
                <h3>{c.name}</h3>
                <p>{c.summary}</p>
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
