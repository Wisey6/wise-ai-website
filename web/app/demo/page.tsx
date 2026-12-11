import Link from "next/link";
import { Close, PageHead } from "@/components/blocks";
import { DemoChat } from "@/components/DemoChat";
import { pageMeta } from "@/lib/meta";
import "../interactive.css";

export const metadata = pageMeta({
  title: "Live demo: an AI assistant that books the job",
  description:
    "Chat with the AI assistant of a sample plumber, venue, clinic or accounting firm. Ask about hours and prices, book a time, and see the job card the owner gets.",
  path: "/demo",
});

export default function DemoPage() {
  return (
    <>
      <PageHead
        eyebrow="Live demo"
        title="Talk to an assistant."
        dim="Watch it book the job."
        lede="Pick a sample business and chat with its assistant the way a customer would. Ask about services and hours, pick a time, and book. On the right is what the owner would see."
        trail={[{ name: "Live demo", path: "/demo" }]}
      />

      <section className="sec tight dm-sec" aria-label="Demo">
        <div className="wrap" data-r>
          <DemoChat />
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="qt-promo" data-r>
            <div>
              <b>Quote on the spot, too.</b>
              <p>Try the instant quote tool: a concreting estimate a customer can get from a tradie&apos;s website in thirty seconds.</p>
            </div>
            <Link className="btn btn-primary" href="/demo/quote">Try the quote tool</Link>
          </div>
        </div>
      </section>

      <section className="sec tight">
        <div className="wrap">
          <div className="dm-after" data-r>
            <span className="tag-example">Example</span>
            <p>
              <b>This is a sample.</b> The businesses, prices and times are made up, and we do not store what you type: messages go to our AI provider only to generate the reply. Use a made-up name and phone number. Yours would run on your real calendar, prices and
              rules, on your own accounts, and hand anything tricky to a person. Read more about <Link href="/services/ai-agents">AI agents</Link> or{" "}
              <Link href="/how-we-work">how we work</Link>.
            </p>
          </div>
        </div>
      </section>

      <Close
        title="Want one for your business?"
        dim="Start with a call."
        lede="Fifteen minutes on the phone. We'll ask how enquiries and bookings reach you today, and tell you plainly whether an assistant would help."
      />
    </>
  );
}
