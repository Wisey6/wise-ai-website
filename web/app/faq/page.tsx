import Link from "next/link";
import { Close, Faq, PageHead, Section } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { ALL_FAQS, FAQ_GROUPS } from "@/content/faq";
import { pageMeta } from "@/lib/meta";
import { faqSchema } from "@/lib/schema";
import "../company.css";

export const metadata = pageMeta({
  title: "Questions about working with Wise AI",
  description:
    "Straight answers about Wise AI: how we work on site, who owns what we build, SiteWise, AI accuracy, what happens after launch, costs and the areas we cover.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(ALL_FAQS)} />
      <PageHead
        eyebrow="FAQ"
        title="Questions,"
        dim="answered plainly."
        lede="Everything owners usually ask us on the first call. If your question is not here, ask it on the call: it is free and takes fifteen minutes."
        trail={[{ name: "FAQ", path: "/faq" }]}
      >
        <nav className="co-jump" aria-label="Question groups" data-r>
          {FAQ_GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`}>{g.title}</a>
          ))}
        </nav>
      </PageHead>

      <Section tight>
        {FAQ_GROUPS.map((g) => (
          <section className="co-fgroup" key={g.id} aria-labelledby={`${g.id}-h`}>
            <div className="co-group" id={g.id} data-r>
              <h2 id={`${g.id}-h`}>{g.title}</h2>
            </div>
            <Faq items={g.items} schema={false} />
          </section>
        ))}
        <div className="ctas co-center" data-r>
          <Link className="btn btn-ghost" href="/how-we-work">How we work</Link>
          <Link className="btn btn-ghost" href="/services">Services</Link>
        </div>
      </Section>

      <Close />
    </>
  );
}
