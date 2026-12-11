import Link from "next/link";
import { Close, PageHead } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import "../company.css";

export const metadata = pageMeta({
  title: "Privacy policy",
  description:
    "How Wise AI Solutions handles your information: what we collect, how we use AI, which providers we use and where, how we keep it secure, and your choices.",
  path: "/privacy",
});

// Before merging, confirm with Tyler:
// - Supabase project region, and the name of the Sydney host used for client backends
// - retention periods below (2 years for enquiries, 5 years for business records)
export default function PrivacyPage() {
  return (
    <>
      <PageHead eyebrow="Privacy" title="Privacy policy" trail={[{ name: "Privacy", path: "/privacy" }]}>
        <p className="meta-line">Last updated 12 December 2026</p>
      </PageHead>

      <article className="prose co-legal">
        <p className="co-short">
          <strong>The short version:</strong> we collect only what you give us. We use it to reply to you and to do the work you ask for. We never sell it. We prefer Australian-based services, and every provider we use has to meet a high security standard. As a small business we may not be required to follow the Privacy Act 1988, but we choose to handle personal information in line with the Australian Privacy Principles.
        </p>

        <h2>Who we are</h2>
        <p>
          {SITE.legalName} (ABN {SITE.abn}) is a business operated by Tyler James Wise in Brisbane, Queensland, Australia. If you have a question about your information, email{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>Your name, email address and phone number, and your business name if you give it, when you book a call or contact us</li>
          <li>Anything you choose to tell us in your message, such as what you would like help with</li>
          <li>The messages you type into the live demo</li>
          <li>Basic technical information your browser sends, such as browser type and the page that referred you</li>
          <li>For clients: the information needed to deliver the agreed work, which may include personal information about your customers or staff</li>
        </ul>
        <p>Please use a made-up first name and phone number in the live demo and do not enter real personal details: it is a sample assistant for an invented business.</p>
        <p>
          We do not collect payment card details through this website. There are no advertising pixels or tracking cookies on this site. We use Vercel Web Analytics and Vercel Speed Insights to count page visits and measure how quickly pages load. They do not use cookies and do not build a personal profile of you. The live demo sets one small functional cookie that counts how many demo messages you have sent today, so we can limit how much the demo is used. It is not used for tracking or advertising, and it expires after two days.
        </p>

        <h2>Why we collect it</h2>
        <ul>
          <li>To arrange the call you booked and prepare for it</li>
          <li>To respond to enquiries you send us</li>
          <li>To generate replies to your messages in the live demo</li>
          <li>To deliver, support and invoice the work we do for clients</li>
          <li>To understand, in aggregate, which pages are useful and keep the site fast</li>
          <li>To keep proper business records</li>
        </ul>
        <p>We will not add you to a marketing list you did not ask for, and we will not sell or rent your information to anyone.</p>

        <h2>How we use AI with your information</h2>
        <p>
          Some of our tools, including the live demo, use AI models from third-party providers such as Anthropic. Messages you type into the demo are sent to Anthropic so a reply can be generated. We do not use your information to train AI models. A person, not a program, makes every decision about you as a client or enquirer: we do not use automated decision-making that significantly affects your rights or interests. Read more in our <Link href="/ai-use">AI use statement</Link>.
        </p>

        <h2>How we choose providers</h2>
        <p>
          We prefer Australian-based services and Australian data centres wherever a suitable one exists. Every provider we use must also meet a high security standard, including encryption and multi-factor sign-in. Where no Australian option fits, we use overseas providers that meet that standard. The providers below process information on our behalf, purely to run Wise AI:
        </p>
        <ul>
          <li><strong>Vercel:</strong> website hosting and cookieless analytics</li>
          <li><strong>Supabase:</strong> the database that stores booking and enquiry submissions</li>
          <li><strong>Resend:</strong> sending form submissions to us by email</li>
          <li><strong>Anthropic:</strong> the AI model behind the live demo and some client tools</li>
          <li><strong>Google Workspace:</strong> our email and documents</li>
          <li><strong>An Australian hosting provider in Sydney:</strong> client systems we host</li>
        </ul>
        <p>Several of these providers are based in the United States and may store data there. Typefaces are served from this website itself. No other third party receives your information.</p>

        <h2>How we keep it secure</h2>
        <p>
          We use encrypted connections, multi-factor sign-in, separate credentials for each client and the least access each job needs. Our security baseline is the Australian Signals Directorate&apos;s Essential Eight. Read more in our <Link href="/security">security policy</Link>. If we become aware of a data breach likely to cause serious harm, we will tell the people affected and the relevant client promptly, and explain what we are doing about it.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep enquiry records for up to two years after we last hear from you, and business records such as invoices for five years, as tax law requires. Client system data is kept as the client&apos;s agreement says. You can ask us to delete your enquiry details at any time.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask us at any time to tell you what information we hold about you, correct anything that is wrong, or delete it. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We reply within 30 days, and usually within a few days.
        </p>

        <h2>Complaints</h2>
        <p>
          If you are unhappy with how we have handled your information, email us first and we will work with you to fix it. If you are not satisfied with our answer, you can contact the Office of the Australian Information Commissioner at <a href="https://www.oaic.gov.au">oaic.gov.au</a>.
        </p>

        <h2>Client systems</h2>
        <p>
          Most tools we build run on the client&apos;s own accounts, so their data stays with them. Where a build needs a system we host, it runs on a server in Sydney, Australia. Either way, we access client systems and data only to build, maintain and support what we have been engaged to deliver, and we treat everything we see there as confidential. We never use client data for other clients, for marketing or to train AI models.
        </p>

        <h2>Changes</h2>
        <p>If this policy changes, we will update this page and the date at the top.</p>

        <h2>Contact</h2>
        <p>
          Tyler Wise, {SITE.legalName}
          <br />
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <br />
          Brisbane, Queensland, Australia
          <br />
          ABN {SITE.abn}
        </p>
        <p>
          See also our <Link href="/terms">terms of use</Link>, <Link href="/security">security policy</Link> and <Link href="/ai-use">AI use statement</Link>.
        </p>
      </article>

      <Close title="Questions about your data?" dim="Just ask." lede="Email tyler@wise-ai.au, or book a 15 minute call about your business." />
    </>
  );
}
