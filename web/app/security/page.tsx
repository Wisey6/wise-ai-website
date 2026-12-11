import Link from "next/link";
import { Close, PageHead } from "@/components/blocks";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";
import "../company.css";

export const metadata = pageMeta({
  title: "Security policy",
  description:
    "How Wise AI Solutions protects your systems and data: Australian-first providers, the Essential Eight baseline, AI-specific threats and what happens if something goes wrong.",
  path: "/security",
});

// Before merging, Tyler to confirm each practice below is true today (publish only what is in place):
// - Essential Eight target (Maturity Level 1), MFA on every account, backups and restore testing
// - "we do not pay ransoms", the 48 hour client notice, the 30 day deletion window
export default function SecurityPage() {
  return (
    <>
      <PageHead eyebrow="Security" title="Security policy" trail={[{ name: "Security", path: "/security" }]}>
        <p className="meta-line">Last updated 12 December 2026</p>
      </PageHead>

      <article className="prose co-legal">
        <p className="co-short">
          <strong>The short version:</strong> we build systems that run inside your business, so we hold ourselves to the Australian Government&apos;s security baseline, the Australian Signals Directorate&apos;s Essential Eight. We prefer Australian-based services, we plan for the newest AI-driven threats, and we tell you quickly if anything goes wrong.
        </p>

        <h2>Who is responsible</h2>
        <p>
          Tyler Wise is accountable for security across {SITE.legalName} and every system we build. We review this policy every six months and after any incident.
        </p>

        <h2>Australian first</h2>
        <p>
          We prefer Australian-owned or Australian-hosted services, and client systems we host run on servers in Sydney. We use an overseas service only when no suitable Australian option exists, and only if it holds a recognised security certification such as ISO 27001 or SOC 2 and offers strong data protection terms. We tell clients which services touch their data before we use them.
        </p>

        <h2>Our baseline: the Essential Eight</h2>
        <ul>
          <li><strong>Multi-factor sign-in:</strong> on every business and client account, using an authenticator app or passkey rather than SMS</li>
          <li><strong>Patching applications:</strong> automatic updates, with critical fixes applied within 48 hours</li>
          <li><strong>Patching operating systems:</strong> automatic updates on all work devices, and no unsupported systems</li>
          <li><strong>Restricting admin access:</strong> separate admin accounts, and admin access to client systems only for as long as a job needs</li>
          <li><strong>Application control:</strong> only approved software on work devices</li>
          <li><strong>Office macros:</strong> blocked unless signed and needed</li>
          <li><strong>Application hardening:</strong> browsers and apps locked down, with unneeded features and plugins turned off</li>
          <li><strong>Backups:</strong> daily automated backups of client systems we host, stored separately and restore-tested every quarter</li>
        </ul>

        <h2>Protecting data</h2>
        <p>
          Data is encrypted in transit and at rest. Passwords and keys live in a password manager or secret store, never in code. Each client has separate credentials, and we use the least access each job needs.
        </p>

        <h2>Newer threats, including AI-driven ones</h2>
        <ul>
          <li><strong>Prompt injection:</strong> AI tools we build treat emails, web pages and documents as information, not instructions. An AI tool cannot send, pay or delete anything without a person approving it.</li>
          <li><strong>Leaks to AI providers:</strong> we use business-grade AI accounts that do not train on customer data, and we keep passwords and keys out of prompts.</li>
          <li><strong>AI phishing and deepfake scams:</strong> any request to change bank details or make an urgent payment is checked by calling a known number, never by replying to the message.</li>
          <li><strong>Software supply chain:</strong> we use well-known software packages, with automated alerts for known vulnerabilities in our code.</li>
          <li><strong>Ransomware:</strong> backups are kept separate from the systems they protect, so they can be restored without paying. We do not pay ransoms.</li>
        </ul>

        <h2>If something goes wrong</h2>
        <p>
          We contain the problem, work out what was affected, and tell affected clients within 48 hours. We help clients decide whether to notify the Office of the Australian Information Commissioner and to report to the Australian Cyber Security Centre through ReportCyber.
        </p>

        <h2>People and suppliers</h2>
        <p>
          Tyler completes security training every year. Any contractor signs a confidentiality agreement and follows this policy. We check each new supplier&apos;s security before we use it.
        </p>

        <h2>When an engagement ends</h2>
        <p>We remove our access, return client data in a usable format, and delete our copies within 30 days unless the client asks us to keep running the service.</p>

        <h2>Report a concern</h2>
        <p>
          If you think you have found a security problem with anything we run, email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. See also our <Link href="/privacy">privacy policy</Link> and <Link href="/ai-use">AI use statement</Link>.
        </p>
      </article>

      <Close title="Is your business ready?" dim="Let's check." lede="Book a 15 minute call and we will look at how your business handles AI, privacy and security." />
    </>
  );
}
