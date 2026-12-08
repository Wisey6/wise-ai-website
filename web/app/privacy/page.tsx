import Link from "next/link";
import { Close, PageHead } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import "../company.css";

export const metadata = pageMeta({
  title: "Privacy policy",
  description:
    "How Wise AI handles your information: what we collect through the booking form and live demo, why, where it is stored, cookieless analytics, and your choices.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHead eyebrow="Privacy" title="Privacy policy" trail={[{ name: "Privacy", path: "/privacy" }]}>
        <p className="meta-line">Last updated 4 December 2026</p>
      </PageHead>

      <article className="prose co-legal">
        <p className="co-short">
          <strong>The short version:</strong> we collect only what you give us through the booking form, the live demo or by emailing us. We use it to reply to you and prepare for our call. We never sell it, and we never share it with anyone who isn&apos;t helping us run Wise AI. This site has no tracking cookies and no advertising pixels. It uses cookieless analytics that count visits without building a profile of you.
        </p>

        <h2>Who we are</h2>
        <p>
          Wise AI is a business operated by Tyler Wise ({SITE.legalName}, ABN {SITE.abn}), based in Brisbane, Queensland, Australia. If you have a question about your information, email{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </p>

        <h2>What we collect</h2>
        <p>When you book a call through the booking form or contact us, we collect:</p>
        <ul>
          <li>Your name, email address and phone number</li>
          <li>Your business name, if you give it</li>
          <li>Anything you choose to tell us in your message, such as what you would like help with</li>
          <li>Basic technical information your browser sends, such as browser type and the page that referred you</li>
        </ul>
        <p>When you use the live demo, we collect the messages you type into it, so that a reply can be generated. Please use a made-up first name and phone number in the demo and do not enter real personal details: it is a sample assistant for an invented business.</p>
        <p>
          We do not collect payment details through this website. There are no advertising pixels or tracking cookies on this site. We use Vercel Web Analytics and Vercel Speed Insights to count page visits and measure how quickly pages load. They do not use cookies and do not build a personal profile of you.
        </p>
        <p>
          The live demo sets one small functional cookie that counts how many demo messages you have sent today, so we can limit how much the demo is used. It is not used for tracking or advertising, and it expires after two days.
        </p>

        <h2>Why we collect it</h2>
        <ul>
          <li>To arrange the call you booked</li>
          <li>To personally review your enquiry and prepare for our call</li>
          <li>To respond to enquiries you send us</li>
          <li>To generate replies to your messages in the live demo</li>
          <li>To understand, in aggregate, which pages are useful and keep the site fast</li>
          <li>To keep proper records of work we do for clients</li>
        </ul>
        <p>We will not add you to a marketing list you did not ask for, and we will not sell or rent your information to anyone.</p>

        <h2>Where it is stored</h2>
        <p>Details you send through the booking form are emailed to us and stored in Wise AI&apos;s customer system, and used to reply to you.</p>
        <p>
          Your submission is stored in a Supabase database and emailed to us through Resend. Both are established service providers used purely to run Wise AI, and they process your information on our behalf.
        </p>
        <p>
          Messages you type into the live demo are sent to Anthropic, which provides the AI model that generates the demo&apos;s replies, and processes them on our behalf. This is why we ask you not to enter personal information into the demo.
        </p>
        <p>
          This website is hosted on Vercel, which also provides the cookieless analytics described above. Its typefaces are served from this website itself. No other third party receives your information. Some of these providers store data on servers outside Australia.
        </p>

        <h2>How long we keep it</h2>
        <p>We keep enquiry records for as long as they are useful to our working relationship, and we delete them on request.</p>

        <h2>Your choices</h2>
        <p>
          You can ask us at any time to tell you what information we hold about you, correct anything that is wrong, or delete your information entirely. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> and we will action it, usually within a few days.
        </p>

        <h2>Client systems</h2>
        <p>
          When we build automation for a client, it runs on that client&apos;s own accounts and their data stays with them. We access those systems only to build, maintain and support what we have been engaged to deliver, and we treat everything we see there as confidential.
        </p>

        <h2>Changes</h2>
        <p>If this policy changes, we will update this page and the date at the top.</p>

        <h2>Contact</h2>
        <p>
          Tyler Wise, Wise AI
          <br />
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <br />
          Brisbane, Queensland, Australia
          <br />
          ABN {SITE.abn}
        </p>
        <p>
          See also our <Link href="/terms">terms of use</Link>.
        </p>
      </article>

      <Close title="Questions about your data?" dim="Just ask." lede="Email tyler@wise-ai.au, or book a 15 minute call about your business." />
    </>
  );
}
