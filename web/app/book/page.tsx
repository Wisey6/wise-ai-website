import Link from "next/link";
import { BookForm } from "@/components/BookForm";
import { Close, PageHead } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import "../interactive.css";

export const metadata = pageMeta({
  title: "Book a 15 minute call",
  description:
    "Book a 15 minute call with Wise AI in Brisbane. Tell us what is eating your week and we will tell you plainly whether a system or an AI agent would help.",
  path: "/book",
});

const STEPS: [string, string][] = [
  ["We listen first", "How enquiries, bookings, quotes and paperwork move through your week, and where the hours go."],
  ["We name the likely jobs", "The one or two places a system would save the most time, talked through in your terms, not ours."],
  ["You get a straight answer", "Whether we can help, what a first build would involve and how cost is worked out. Sometimes the answer is not yet, and we will say so."],
];

export default function BookPage() {
  return (
    <>
      <PageHead
        eyebrow="Book a call"
        title="15 minutes with Tyler."
        dim="No pitch."
        lede="A short phone or video call about how your business runs today and where it costs you time. Leave your details and we will ring to find a time that suits."
        trail={[{ name: "Book a call", path: "/book" }]}
      />

      <section className="sec tight bk-sec">
        <div className="wrap two">
          <div className="panel bk-panel" data-r>
            <h2 className="bk-h">Tell us a little and we&apos;ll call you</h2>
            <p className="bk-sub">We get back to you within one business day. Business hours, Brisbane time.</p>
            <BookForm />
            <noscript>
              <p className="note">
                This form needs JavaScript. You can email us directly at <a href="mailto:tyler@wise-ai.au?subject=Book%20a%20call">tyler@wise-ai.au</a>.
              </p>
            </noscript>
          </div>

          <aside className="bk-aside" aria-labelledby="bk-what">
            <span className="eyebrow" id="bk-what" data-r>
              What happens on the call
            </span>
            <ol className="bk-steps">
              {STEPS.map(([title, text], i) => (
                <li key={title} data-r>
                  <span className="bk-n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <b>{title}</b>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="bk-note" data-r>
              No obligation and no follow-up sequence. If we are not the right fit, you have spent 15 minutes and got a second opinion.
            </p>
            <p className="bk-note" data-r>
              Want to see what an assistant feels like first? <Link href="/demo">Try the live demo</Link>, or read <Link href="/how-we-work">how we work</Link>.
            </p>
          </aside>
        </div>
      </section>

      <Close title="Rather see it first?" dim="Try the demo." lede="Chat with a sample business's assistant and watch the booking land as a job card. Then come back and book the call." />
    </>
  );
}
