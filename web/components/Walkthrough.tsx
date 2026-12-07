import Link from "next/link";
import type { CSSProperties } from "react";
import { ACTOR_LABEL, CUSTOMER_LABEL, type Example } from "@/content/examples";
import { INDUSTRIES, SERVICES } from "@/lib/site";

/**
 * One "how it can work" example as a vertical, numbered timeline.
 * Styles live in app/sectors.css, which every page using this imports.
 */
export function Walkthrough({ ex, showIndustry = true, compact = false }: { ex: Example; showIndustry?: boolean; compact?: boolean }) {
  const industry = INDUSTRIES.find((i) => i.slug === ex.industry);
  const service = SERVICES.find((s) => s.slug === ex.service);
  const titleId = `wt-${ex.slug}-t`;

  return (
    <article className={`wt${compact ? " wt-compact" : ""}`} id={ex.slug} aria-labelledby={titleId} data-r>
      <header className="wt-head">
        <div className="wt-tags">
          <span className="tag-example">Example</span>
          {industry && <span className="wt-ind">{industry.name}</span>}
        </div>
        <h3 id={titleId}>{ex.title}</h3>
        <p className="wt-sit">{ex.situation}</p>
      </header>

      <ol className="wt-steps" aria-label="Step by step">
        {ex.steps.map((s, i) => (
          <li className="wt-step" data-who={s.who} key={i} style={{ "--i": i } as CSSProperties}>
            <span className="wt-n" aria-hidden="true">{i + 1}</span>
            <div className="wt-body">
              <span className="wt-who">{s.who === "customer" ? CUSTOMER_LABEL[ex.industry] : ACTOR_LABEL[s.who]}</span>
              <b>{s.does}</b>
              <p>{s.note}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="wt-end">
        <span className="wt-k">What you see at the end</span>
        <p>{ex.ownerSees}</p>
      </div>

      <div className="wt-tools">
        <span className="wt-k">Typically connects</span>
        <ul>
          {ex.tools.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <div className="wt-links">
        {service && <Link href={`/services/${service.slug}`}>{service.name} <span aria-hidden="true">→</span></Link>}
        {showIndustry && industry && <Link href={`/industries/${industry.slug}`}>More for {industry.name.toLowerCase()} <span aria-hidden="true">→</span></Link>}
      </div>
    </article>
  );
}
