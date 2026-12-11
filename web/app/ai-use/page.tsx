import Link from "next/link";
import { Close, PageHead } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import "../company.css";

export const metadata = pageMeta({
  title: "AI use statement",
  description:
    "How Wise AI Solutions uses AI: who is accountable, human review, telling people when they are talking to AI, honest claims and no training on your data.",
  path: "/ai-use",
});

export default function AiUsePage() {
  return (
    <>
      <PageHead eyebrow="AI use" title="How we use AI" trail={[{ name: "AI use", path: "/ai-use" }]}>
        <p className="meta-line">Last updated 12 December 2026</p>
      </PageHead>

      <article className="prose co-legal">
        <p className="co-short">
          <strong>The short version:</strong> we build AI tools for businesses, so we hold ourselves to a clear standard. We follow the Australian Government&apos;s Guidance for AI Adoption, a person stays in charge of anything that matters, and your data is never used to train AI.
        </p>

        <h2>Our commitments</h2>
        <ul>
          <li><strong>Someone accountable:</strong> Tyler Wise is responsible for every AI system we build or use.</li>
          <li><strong>A person in charge:</strong> AI drafts, sorts and suggests. A person reviews anything that matters before it is sent, decided or billed.</li>
          <li><strong>People are told:</strong> any chatbot or assistant we build says it is AI and offers a way to reach a person.</li>
          <li><strong>Honest claims:</strong> we describe what our tools do and do not do, and we do not promise results AI cannot deliver.</li>
          <li><strong>Your data, not training data:</strong> we do not use client or customer data to train AI models.</li>
          <li><strong>An AI register:</strong> for each client build we keep a list of every AI tool used, what it does, what data it touches, who is responsible and how it is switched off.</li>
          <li><strong>Tested and watched:</strong> we test tools with real scenarios before they go live and review them afterwards.</li>
          <li><strong>Secure by default:</strong> every AI tool we build follows our <Link href="/security">security policy</Link>.</li>
        </ul>

        <h2>Automated decisions</h2>
        <p>
          We do not use automated decision-making that significantly affects you. When we build tools for a client that do, we help the client describe them accurately in their own privacy policy, as the Privacy Act now requires for businesses it covers.
        </p>

        <h2>Questions</h2>
        <p>
          Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. See also our <Link href="/privacy">privacy policy</Link>.
        </p>
      </article>

      <Close />
    </>
  );
}
