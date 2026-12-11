import Link from "next/link";
import { INDUSTRIES, LOCATIONS, SERVICES, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="fgrid wrap">
        <div>
          <b className="fh">Wise AI</b>
          <p>We build it inside your business, and stay until it runs.</p>
          <p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            Brisbane, Queensland
          </p>
        </div>
        <div>
          <b className="fh">Services</b>
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>{s.name}</Link>
          ))}
          <Link href="/how-we-work">How we work</Link>
          <Link href="/demo">Try the live demo</Link>
        </div>
        <div>
          <b className="fh">Industries</b>
          {INDUSTRIES.map((s) => (
            <Link key={s.slug} href={`/industries/${s.slug}`}>{s.name}</Link>
          ))}
          <Link href="/examples">How it can work</Link>
        </div>
        <div>
          <b className="fh">Areas</b>
          {LOCATIONS.map((s) => (
            <Link key={s.slug} href={`/locations/${s.slug}`}>{s.name}</Link>
          ))}
        </div>
        <div>
          <b className="fh">Company</b>
          <Link href="/work">Work</Link>
          <Link href="/articles">Articles</Link>
          <Link href="/about">About</Link>
          <Link href="/stack">Our stack</Link>
          <Link href="/faq">Questions</Link>
          <Link href="/book">Book a call</Link>
        </div>
      </div>
      <div className="fbase wrap">
        <span>&copy; 2026 {SITE.legalName} · ABN {SITE.abn}</span>
        <span>
          <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/security">Security</Link> · <Link href="/ai-use">AI use</Link>
        </span>
      </div>
    </footer>
  );
}
