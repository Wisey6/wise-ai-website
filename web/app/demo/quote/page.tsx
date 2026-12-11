import Link from "next/link";
import { Close, PageHead } from "@/components/blocks";
import { QuoteTool } from "@/components/QuoteTool";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Live demo: an instant quote tool for tradies",
  description:
    "Try an instant concreting estimate: pick the job, the size, the finish and the access, and see a price range with the working shown. Sample rates, built to show what a quote tool on your own website could do.",
  path: "/demo/quote",
});

export default function QuoteDemoPage() {
  return (
    <>
      <PageHead
        eyebrow="Live demo · instant quotes"
        title="A price in thirty seconds."
        dim="A lead you can price straight away."
        lede="This is the kind of quote tool we build into a tradie's website. Your customer gets a fair price range on the spot. You get the job details already filled in. Try it as a customer would."
        trail={[
          { name: "Live demo", path: "/demo" },
          { name: "Instant quotes", path: "/demo/quote" },
        ]}
      />

      <section className="sec tight dm-sec" aria-label="Quote tool demo">
        <div className="wrap" data-r>
          <QuoteTool />
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="dm-after" data-r>
            <span className="tag-example">Example</span>
            <p>
              <b>This is a sample.</b> The rates are made up for the demo and are not anyone&apos;s real prices. Yours would use your own rates, minimums and rules, and could send each request
              straight to your inbox or job app. Prefer to talk to it? <Link href="/demo">Try the booking assistant</Link>.
            </p>
          </div>
        </div>
      </section>

      <Close
        title="Want one on your website?"
        dim="Start with a call."
        lede="Fifteen minutes on the phone. Tell us how you quote today, and we'll tell you plainly whether a tool like this would save you time."
      />
    </>
  );
}
