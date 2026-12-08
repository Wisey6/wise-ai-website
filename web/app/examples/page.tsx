import Link from "next/link";
import { Close, PageHead, Section } from "@/components/blocks";
import { Walkthrough } from "@/components/Walkthrough";
import { examplesFor } from "@/content/examples";
import { INDUSTRIES } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import "../sectors.css";

export const metadata = pageMeta({
  title: "How AI and automation can work, step by step",
  description:
    "Step-by-step examples for trades, venues, clinics and professional firms: a missed call becomes a booked job, an enquiry becomes a paid deposit, and more.",
  path: "/examples",
});

const CASE: Record<string, { href: string; label: string }> = {
  trades: { href: "/work/sitewise", label: "See SiteWise, built for one business and not for sale" },
  "venues-hospitality": { href: "/work/venue-operating-system", label: "See the venue case study" },
  "clinics-allied-health": { href: "/work/practice-website", label: "See the practice website build" },
  "professional-services": { href: "/work/quote-generator", label: "See the quote generator build" },
};

export default function ExamplesPage() {
  return (
    <>
      <PageHead
        eyebrow="How it can work"
        title="Everyday moments."
        dim="Turned into working systems."
        lede="Short walk-throughs of the kind of thing we build, step by step: who does what, what the system handles, and what you see at the end. Pick your industry."
        trail={[{ name: "Examples", path: "/examples" }]}
      >
        <nav className="sx-jump" aria-label="Jump to an industry" data-r>
          {INDUSTRIES.map((i) => (
            <a key={i.slug} href={`#${i.slug}`}>{i.name}</a>
          ))}
        </nav>
        <p className="sx-note" data-r>
          <span className="tag-example">Example</span>
          <span>
            These are illustrations with invented businesses, not client results. Every real build starts with a day on site, so yours will fit how your business
            already works. For real projects, see <Link href="/work">our work</Link>.
          </span>
        </p>
      </PageHead>

      <Section>
        {INDUSTRIES.map((ind) => (
          <section className="sx-group" id={ind.slug} key={ind.slug} aria-labelledby={`${ind.slug}-h`}>
            <div className="sx-group-head" data-r>
              <div>
                <h2 id={`${ind.slug}-h`}>{ind.name}</h2>
                <p>{ind.short}</p>
              </div>
              <div className="ctas" style={{ gap: 20 }}>
                <Link href={`/industries/${ind.slug}`}>{ind.name} in detail →</Link>
                <Link href={CASE[ind.slug].href}>{CASE[ind.slug].label} →</Link>
              </div>
            </div>
            <div className="wt-grid">
              {examplesFor(ind.slug).map((ex) => (
                <Walkthrough ex={ex} key={ex.slug} />
              ))}
            </div>
          </section>
        ))}
      </Section>

      <Close
        title="Spotted your week in here?"
        dim="Let's talk about it."
        lede="Fifteen minutes on the phone. Tell us which of these sounds most like your business and we'll tell you plainly whether we can build it, and what it would take."
      />
    </>
  );
}
