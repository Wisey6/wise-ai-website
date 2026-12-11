"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ACCESS, FINISHES, JOB_TYPES, THICKNESSES, estimate, money, type Access, type Finish, type JobType, type QuoteInput } from "@/content/quote";

/** Instant concreting estimate with sample rates. Runs in the browser; nothing is sent. */
export function QuoteTool() {
  const [q, setQ] = useState<QuoteInput>({ job: "driveway", length: 12, width: 4, thickness: 125, finish: "broom", access: "easy", removal: false, mesh: true });
  const [showCard, setShowCard] = useState(false);
  const [flash, setFlash] = useState(0);
  const first = useRef(true);
  const r = useMemo(() => estimate(q), [q]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setFlash((f) => f + 1);
    setShowCard(false);
  }, [r.total]);

  const set = <K extends keyof QuoteInput>(k: K, v: QuoteInput[K]) => setQ((s) => ({ ...s, [k]: v }));
  const pickJob = (id: JobType) => {
    const j = JOB_TYPES.find((x) => x.id === id);
    if (j) setQ((s) => ({ ...s, job: id, length: j.l, width: j.w, thickness: j.thickness }));
  };
  const num = (v: string, max: number) => Math.min(max, Math.max(0, Number(v) || 0));
  const jobLabel = JOB_TYPES.find((j) => j.id === q.job)?.label ?? "";
  const finishLabel = FINISHES.find((f) => f.id === q.finish)?.label ?? "";
  const accessLabel = ACCESS.find((a) => a.id === q.access)?.label ?? "";

  return (
    <div className="qt">
      <form className="qt-card" onSubmit={(e) => e.preventDefault()} aria-label="Job details">
        <div className="qt-step">
          <div className="qt-k"><em>01</em>What are we pouring?</div>
          <div className="qt-opts c4">
            {JOB_TYPES.map((j) => (
              <button key={j.id} type="button" className="qt-opt" aria-pressed={q.job === j.id} onClick={() => pickJob(j.id)}>
                <b>{j.label}</b>
                <span>{j.line}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="qt-step">
          <div className="qt-k"><em>02</em>How big?</div>
          <p className="qt-sub">Rough measurements are fine.</p>
          <div className="qt-dims">
            <div className="qt-num">
              <label htmlFor="qt-l">Length</label>
              <div className="qt-box"><input id="qt-l" type="number" inputMode="decimal" min={0} max={200} step="0.1" value={q.length} onChange={(e) => set("length", num(e.target.value, 200))} /><span>m</span></div>
            </div>
            <div className="qt-num">
              <label htmlFor="qt-w">Width</label>
              <div className="qt-box"><input id="qt-w" type="number" inputMode="decimal" min={0} max={100} step="0.1" value={q.width} onChange={(e) => set("width", num(e.target.value, 100))} /><span>m</span></div>
            </div>
            <div className="qt-num">
              <label htmlFor="qt-t">Thickness</label>
              <div className="qt-box">
                <select id="qt-t" value={q.thickness} onChange={(e) => set("thickness", Number(e.target.value))}>
                  {THICKNESSES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <span>mm</span>
              </div>
            </div>
          </div>
        </div>

        <div className="qt-step">
          <div className="qt-k"><em>03</em>Finish</div>
          <div className="qt-opts c4">
            {FINISHES.map((f) => (
              <button key={f.id} type="button" className="qt-opt" aria-pressed={q.finish === f.id} onClick={() => set("finish", f.id as Finish)}>
                <b>{f.label}</b>
                <span>{f.line}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="qt-step">
          <div className="qt-k"><em>04</em>Getting the concrete in</div>
          <div className="qt-opts c3">
            {ACCESS.map((a) => (
              <button key={a.id} type="button" className="qt-opt" aria-pressed={q.access === a.id} onClick={() => set("access", a.id as Access)}>
                <b>{a.label}</b>
                <span>{a.line}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="qt-step">
          <div className="qt-k"><em>05</em>Extras</div>
          <div className="qt-toggles">
            <label className="qt-tog">
              <span><b>Old concrete to remove</b><small>Break out and take away</small></span>
              <input type="checkbox" checked={q.removal} onChange={(e) => set("removal", e.target.checked)} />
              <span className="qt-sw" aria-hidden="true" />
            </label>
            <label className="qt-tog">
              <span><b>Reinforcing mesh</b><small>Recommended for driveways and slabs</small></span>
              <input type="checkbox" checked={q.mesh} onChange={(e) => set("mesh", e.target.checked)} />
              <span className="qt-sw" aria-hidden="true" />
            </label>
          </div>
        </div>
      </form>

      <aside className="qt-res" aria-labelledby="qt-res-h">
        <span className="qt-tag">Sample rates</span>
        <span className="eyebrow" id="qt-res-h">Your estimate</span>
        <div className="qt-big" aria-live="polite">
          <span key={flash} className={`qt-tick${flash ? " flash" : ""}`}>
            {r.area > 0 ? <>{money(r.low)}<small>to</small>{money(r.high)}</> : "$0"}
          </span>
        </div>
        <div className="qt-meta">
          <div><b>{r.area.toFixed(1)} m²</b><span>Area</span></div>
          <div><b>{r.volume.toFixed(1)} m³</b><span>Concrete</span></div>
          <div><b>{r.days || "-"} {r.days === 1 ? "day" : "days"}</b><span>On site</span></div>
        </div>
        <ul className="qt-lines">
          {r.lines.map((l) => (
            <li key={l.label}><div><b>{l.label}</b><small>{l.detail}</small></div><span>{money(l.amount)}</span></li>
          ))}
          {r.minimumApplied && <li className="min"><div><b>Minimum job applies</b><small>Small jobs are charged at the minimum</small></div><span>{money(r.total)}</span></li>}
        </ul>
        <p className="qt-note">A guide only, using made-up sample rates for this demo. A real tool uses your rates, your minimums and your rules.</p>
        <div className="qt-cta">
          <button type="button" className="btn btn-primary" onClick={() => setShowCard(true)} disabled={r.area === 0}>See what the business gets</button>
          <Link className="btn btn-ghost" href="/book">Get one for your business</Link>
        </div>
        {showCard && (
          <div className="qt-sent" role="status">
            <b>New quote request · {jobLabel}</b>
            {r.area.toFixed(1)} m² at {q.thickness} mm, {finishLabel.toLowerCase()} finish, {accessLabel.toLowerCase()}
            {q.removal ? ", old concrete to remove" : ""}{q.mesh ? ", mesh" : ""}. Estimate {money(r.low)} to {money(r.high)}, about {r.days} {r.days === 1 ? "day" : "days"} on site.
            <br />
            In a real build this lands in your inbox or job app with the customer's details, ready to confirm with a site visit. Nothing was sent here.
          </div>
        )}
      </aside>
    </div>
  );
}
