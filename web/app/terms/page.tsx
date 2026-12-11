import Link from "next/link";
import { Close, PageHead } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import "../company.css";

export const metadata = pageMeta({
  title: "Terms of use",
  description:
    "The terms for using the Wise AI website: general information only, how the live demo works, intellectual property, liability and the law of Queensland.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHead eyebrow="Terms" title="Terms of use" trail={[{ name: "Terms", path: "/terms" }]}>
        <p className="meta-line">Last updated 12 December 2026</p>
      </PageHead>

      <article className="prose co-legal">
        <p className="co-short">
          <strong>The short version:</strong> this website exists to explain what Wise AI does and let you book a call. The information on it is general, the examples and the live demo are illustrations, and the real commitments live in the written agreement we sign with each client.
        </p>

        <h2>Who you are dealing with</h2>
        <p>
          This website is operated by Tyler James Wise trading as {SITE.legalName} (ABN {SITE.abn}) of Brisbane, Queensland, Australia.
        </p>

        <h2>Using this site</h2>
        <p>
          You are welcome to browse this website and use it to learn about Wise AI and get in touch. Please do not attempt to disrupt the site, access it in ways it was not intended to be accessed, or use it for anything unlawful.
        </p>

        <h2>Examples and the live demo</h2>
        <p>
          The worked examples and the live demo are a starting point, not a formal assessment. Examples marked as such use invented businesses and data. The live demo is a sample AI assistant for an invented business: its replies are generated automatically, may be inaccurate, and are not commitments by Wise AI or any real business. Nothing it says makes a real booking. Please use a made-up name and phone number and do not enter real personal details into it. Everything on this site is general in nature, cannot account for everything happening in your business, and is not professional, financial or legal advice. Nothing on this site is an offer, or a guarantee of any particular result.
        </p>

        <h2>Client engagements</h2>
        <p>
          Any actual work we do for you is governed by a separate written proposal or agreement covering scope, price, timing and responsibilities. If anything on this website conflicts with that agreement, the agreement takes precedence.
        </p>

        <h2>AI-built tools</h2>
        <p>
          Some of the tools we build use AI models supplied by third parties. AI output can be wrong or incomplete, so our tools are built to support your staff, not to replace their judgement, and a person should check AI output before relying on it for anything important. Each client agreement sets out who reviews what, who owns the outputs, and how third-party AI providers are used. See our <Link href="/ai-use">AI use statement</Link> and <Link href="/security">security policy</Link>.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The content, design, wording, code and branding on this site belong to Wise AI, except where third-party material is credited. Business names and work shown in our portfolio remain the property of those businesses and appear with their permission. Please do not reproduce substantial parts of this site without asking us first.
        </p>

        <h2>Links to other sites</h2>
        <p>Where we link to a client site or an external service, we are not responsible for that site&apos;s content or for how it handles your information.</p>

        <h2>Availability and liability</h2>
        <p>
          We take care to keep this site accurate and available, but we cannot promise it will always be error-free or uninterrupted. To the extent the law allows, we are not liable for any loss arising from your use of this website, or from reliance on the general information it contains. Nothing in these terms limits any rights you have under the Australian Consumer Law that cannot be excluded.
        </p>

        <h2>Changes</h2>
        <p>We may update these terms from time to time. The current version is always the one on this page, with the date shown at the top.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of Queensland, Australia.</p>

        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. See also our <Link href="/privacy">privacy policy</Link>, <Link href="/security">security policy</Link> and <Link href="/ai-use">AI use statement</Link>.
        </p>
      </article>

      <Close />
    </>
  );
}
