import Link from "next/link";
import { Cards, Close, PageHead, Section, Steps } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { LOCATION_PAGES } from "@/content/locations";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
import { LOCATIONS } from "@/lib/site";
import "../sectors.css";

const description =
  "Wise AI is based in Brisbane and works on site with businesses across South East Queensland: Gold Coast, Sunshine Coast, Ipswich, Logan and Moreton Bay.";

export const metadata = pageMeta({ title: "Areas we work in across South East Queensland", description, path: "/locations" });

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={serviceSchema({ name: "AI, automation and custom systems for South East Queensland businesses", description, path: "/locations" })} />
      <PageHead
        eyebrow="Locations"
        title="Based in Brisbane."
        dim="On site across South East Queensland."
        lede="The work starts with a day inside your business, so we come to you. We are based in Brisbane, have no other offices, and travel to businesses from the Sunshine Coast to the Gold Coast and out west to Ipswich."
        trail={[{ name: "Locations", path: "/locations" }]}
      />

      <Section tight>
        <Cards
          cols={3}
          items={LOCATION_PAGES.map((p) => ({
            href: `/locations/${p.slug}`,
            title: LOCATIONS.find((l) => l.slug === p.slug)!.name,
            text: p.summary,
            more: "How we work there",
          }))}
        />
      </Section>

      <Section eyebrow="Wherever you are" title="Same method." dim="We do the travelling.">
        <Steps />
        <p className="sx-note" data-r>
          <span>
            Between visits we work inside your systems, on your own accounts. See <Link href="/how-we-work">how we work</Link> in full, or browse{" "}
            <Link href="/examples">step-by-step examples</Link> by industry.
          </span>
        </p>
      </Section>

      <Close />
    </>
  );
}
