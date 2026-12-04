import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

/** Light page header for every page except the homepage. */
export function PageHead({ eyebrow, title, dim, lede, trail, children }: { eyebrow: string; title: string; dim?: string; lede?: string; trail?: { name: string; path: string }[]; children?: ReactNode }) {
  return (
    <header className="phead wrap">
      {trail && (
        <>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            {trail.map((t, i) => (
              <span key={t.path}>
                <i aria-hidden="true">/</i>
                {i === trail.length - 1 ? <span aria-current="page">{t.name}</span> : <Link href={t.path}>{t.name}</Link>}
              </span>
            ))}
          </nav>
          <JsonLd data={breadcrumbSchema(trail)} />
        </>
      )}
      <span className="eyebrow" data-r>{eyebrow}</span>
      <h1 className="h-l" data-r>
        {title}
        {dim && <> <span className="dim">{dim}</span></>}
      </h1>
      {lede && <p className="lede" data-r>{lede}</p>}
      {children}
    </header>
  );
}

export function Section({ eyebrow, title, dim, children, id, tight }: { eyebrow?: string; title?: string; dim?: string; children: ReactNode; id?: string; tight?: boolean }) {
  return (
    <section className={`sec${tight ? " tight" : ""}`} id={id}>
      <div className="wrap">
        {title && (
          <div className="sec-head" data-r>
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h2 className="h-l">
              {title}
              {dim && <> <span className="dim">{dim}</span></>}
            </h2>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/** The four-step method: on site, map, ship, run. */
export function Steps() {
  const steps = [
    ["Day 1", "On site", "We sit with whoever answers the phone, takes the bookings and does the books, and watch how the work really happens."],
    ["Days 2–3", "Map", "Together we pick the three jobs eating the most hours, and agree what done looks like in numbers."],
    ["Days 4–10", "Ship", "The first system goes live on your own accounts. Your team uses it while we are still in the room."],
    ["After", "Run", "We stay on call, fix what breaks, and keep building the next piece each month."],
  ];
  return (
    <div className="steps">
      {steps.map(([when, name, text], i) => (
        <div className="step" data-r key={name}>
          <span className="dot">{i + 1}</span>
          <span className="when">{when}</span>
          <h3>{name}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export function Compare({ them, rows }: { them: string; rows: [string, string, string][] }) {
  return (
    <div className="vs" data-r role="table" aria-label={`${them} compared with Wise AI`}>
      <div className="r h" role="row">
        <span role="columnheader" />
        <span role="columnheader">{them}</span>
        <span role="columnheader">Wise AI</span>
      </div>
      {rows.map(([k, a, b]) => (
        <div className="r" role="row" key={k}>
          <span role="rowheader">{k}</span>
          <span className="them" role="cell">{a}</span>
          <span className="us" role="cell">{b}</span>
        </div>
      ))}
    </div>
  );
}

export function Cards({ items, cols = 3 }: { items: { href?: string; kicker?: string; title: string; text: string; more?: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`cards c${cols}`}>
      {items.map((c) => {
        const inner = (
          <>
            {c.kicker && <span className="kicker">{c.kicker}</span>}
            <h3>{c.title}</h3>
            <p>{c.text}</p>
            {c.href && <span className="more">{c.more ?? "Read more"} →</span>}
          </>
        );
        return c.href ? (
          <Link className="card" href={c.href} key={c.title} data-r>{inner}</Link>
        ) : (
          <div className="card" key={c.title} data-r>{inner}</div>
        );
      })}
    </div>
  );
}

export function Faq({ items, schema = true }: { items: { q: string; a: string }[]; schema?: boolean }) {
  return (
    <div className="faq">
      {schema && <JsonLd data={faqSchema(items)} />}
      {items.map((i) => (
        <details key={i.q} data-r>
          <summary>{i.q}</summary>
          <p>{i.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing band on every page: one clear action. */
export function Close({ title = "Let's build yours.", dim = "Start with a call.", lede = "Fifteen minutes on the phone. We'll ask how your week really runs and tell you plainly whether we can help." }: { title?: string; dim?: string; lede?: string }) {
  return (
    <section className="close" id="contact">
      <span className="eyebrow" data-r>Get started</span>
      <h2 className="h-xl" data-r>
        {title} <span className="dim">{dim}</span>
      </h2>
      <p className="lede" data-r>{lede}</p>
      <div className="ctas" data-r>
        <Link className="btn btn-primary" href="/book">Book a 15 minute call</Link>
        <Link className="btn btn-ghost" href="/demo">Try the live demo</Link>
      </div>
    </section>
  );
}
