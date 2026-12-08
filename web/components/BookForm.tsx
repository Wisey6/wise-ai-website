"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";

type Field = "name" | "business" | "phone" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "ok" | "fail";

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const PREFILL: Field[] = ["name", "email", "phone", "business"];
const LIMITS: Record<Field, number> = { name: 120, business: 160, phone: 40, email: 200, message: 1500 };

/** Same rules as the enquiry route and the lead-intake function. */
function normalisePhone(raw: string): string | null {
  if (!raw) return null;
  let p = raw.replace(/[\s\-().]/g, "");
  if (/^\+6104\d{8}$/.test(p)) p = "+61" + p.slice(4);
  else if (/^04\d{8}$/.test(p)) p = "+61" + p.slice(1);
  else if (/^614\d{8}$/.test(p)) p = "+" + p;
  return /^\+\d{8,15}$/.test(p) ? p : null;
}

function validate(v: Record<Field, string>): Errors {
  if (!v.name) return { name: "We just need your name." };
  if (!v.email && !v.phone) return { phone: "Add a phone number or an email so we can reach you.", email: " " };
  if (v.email && !EMAIL.test(v.email)) return { email: "That email doesn't look right. Mind checking it?" };
  if (v.phone && !normalisePhone(v.phone) && !v.email) return { phone: "We can't read that number. Use a mobile like 0400 000 000, or add an email as well." };
  return {};
}

const SERVER_ERRORS: Record<string, Errors> = {
  name_required: { name: "We just need your name." },
  contact_required: { phone: "Add a phone number or an email so we can reach you.", email: " " },
  invalid_email: { email: "That email doesn't look right. Mind checking it?" },
  invalid_phone: { phone: "We can't read that number. Use a mobile like 0400 000 000, or add an email as well." },
};

function mailtoHref(v: Record<Field, string>): string {
  const subject = "Call request" + (v.business ? `, ${v.business}` : v.name ? `, ${v.name}` : "");
  const body = [
    "Hi Tyler,",
    "",
    "I'd like a quick call.",
    "",
    `Name: ${v.name || "-"}`,
    `Business: ${v.business || "-"}`,
    `Phone: ${v.phone || "-"}`,
    `Email: ${v.email || "-"}`,
    "",
    `What is eating my week: ${v.message || "-"}`,
  ].join("\n");
  return `mailto:tyler@wise-ai.au?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function BookForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const failRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [firstName, setFirstName] = useState("");
  const [mailto, setMailto] = useState("mailto:tyler@wise-ai.au?subject=Call%20request");

  // Prefill from ?name=&email=&phone=&business= (e.g. links from emails). Writes the DOM directly
  // so the page itself can stay static.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const q = new URLSearchParams(window.location.search);
    for (const k of PREFILL) {
      const v = (q.get(k) ?? "").trim().slice(0, LIMITS[k]);
      const el = form.elements.namedItem(k);
      if (v && el instanceof HTMLInputElement && !el.value) el.value = v;
    }
  }, []);

  useEffect(() => {
    const target = status === "ok" ? doneRef.current : status === "fail" ? failRef.current : null;
    if (!target) return;
    target.focus({ preventScroll: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  }, [status]);

  function values(): Record<Field, string> & { website: string } {
    const fd = new FormData(formRef.current ?? undefined);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    return { name: get("name"), business: get("business"), phone: get("phone"), email: get("email"), message: get("message"), website: get("website") };
  }

  function focusFirst(errs: Errors) {
    const first = (Object.keys(errs) as Field[])[0];
    const el = first && formRef.current?.elements.namedItem(first);
    if (el instanceof HTMLElement) el.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const v = values();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusFirst(errs);
      return;
    }
    setStatus("sending");
    setMailto(mailtoHref(v));
    setFirstName(v.name.split(/\s+/)[0] ?? "");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
        signal: AbortSignal.timeout(20_000),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && data?.ok) return setStatus("ok");
      const fieldErrs = data?.error ? SERVER_ERRORS[data.error] : undefined;
      if (res.status === 400 && fieldErrs) {
        setErrors(fieldErrs);
        setStatus("idle");
        focusFirst(fieldErrs);
        return;
      }
      setStatus("fail");
    } catch {
      setStatus("fail");
    }
  }

  function clearError(e: FormEvent<HTMLFormElement>) {
    // Clear the message as soon as someone starts fixing a field. Phone and email share the
    // "add one of these" message, so fixing either clears both.
    const name = (e.target as HTMLInputElement).name as Field;
    const pair = errors.email === " " && (name === "phone" || name === "email");
    if (!errors[name] && !pair) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      if (pair) {
        delete next.phone;
        delete next.email;
      }
      return next;
    });
  }

  if (status === "ok") {
    return (
      <div className="done bk-done" ref={doneRef} tabIndex={-1} role="status">
        <span className="bk-badge">Received</span>
        <h2>{firstName ? `Thanks, ${firstName}. We've got your details.` : "Thanks. We've got your details."}</h2>
        <p>Tyler will be in touch within one business day to find a time for the call. Nothing else to do in the meantime.</p>
        <p>
          If something is urgent, email <a href="mailto:tyler@wise-ai.au">tyler@wise-ai.au</a>. While you wait, you can{" "}
          <Link href="/demo">try the live demo</Link>.
        </p>
      </div>
    );
  }

  const field = (k: Field) => ({
    id: `bk-${k}`,
    name: k,
    maxLength: LIMITS[k],
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k]?.trim() ? `bk-${k}-err` : undefined,
  });
  const err = (k: Field) =>
    errors[k]?.trim() ? (
      <p className="bk-err" id={`bk-${k}-err`}>
        {errors[k]}
      </p>
    ) : null;
  const sending = status === "sending";

  return (
    <>
      <form ref={formRef} className="form bk-form" noValidate onSubmit={onSubmit} onInput={clearError} aria-busy={sending}>
        <div className="bk-row">
          <div className="bk-field">
            <label htmlFor="bk-name">Your name</label>
            <input {...field("name")} type="text" autoComplete="name" placeholder="Jane Smith" required />
            {err("name")}
          </div>
          <div className="bk-field">
            <label htmlFor="bk-business">
              Business <span className="bk-opt">(optional)</span>
            </label>
            <input {...field("business")} type="text" autoComplete="organization" placeholder="Smith & Co" />
            {err("business")}
          </div>
        </div>
        <div className="bk-row">
          <div className="bk-field">
            <label htmlFor="bk-phone">Mobile or phone</label>
            <input {...field("phone")} type="tel" autoComplete="tel" inputMode="tel" placeholder="0400 000 000" />
            {err("phone")}
          </div>
          <div className="bk-field">
            <label htmlFor="bk-email">Email</label>
            <input {...field("email")} type="email" autoComplete="email" inputMode="email" placeholder="jane@business.com.au" />
            {err("email")}
          </div>
        </div>
        <div className="bk-field">
          <label htmlFor="bk-message">
            What is eating your week? <span className="bk-opt">(optional)</span>
          </label>
          <textarea {...field("message")} placeholder="For example: we miss calls while we're on the tools, and quotes go cold." />
          {err("message")}
        </div>
        <div className="hp" aria-hidden="true">
          <label htmlFor="bk-website">Leave this empty</label>
          <input id="bk-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <button className="btn btn-primary bk-send" type="submit" disabled={sending}>
          {sending ? (
            <>
              <span className="bk-spin" aria-hidden="true" /> Sending
            </>
          ) : (
            "Ask Tyler to call me"
          )}
        </button>
        <p className="sr" role="status">
          {sending ? "Sending your details" : ""}
        </p>
        <p className="note">
          A phone number or an email is enough. We only use your details to reply to you. See the <Link href="/privacy">privacy policy</Link>.
        </p>
      </form>

      {status === "fail" && (
        <div className="done bk-done bk-fail" ref={failRef} tabIndex={-1} role="alert">
          <span className="bk-badge">Not sent</span>
          <h2>That didn&apos;t come through on our end.</h2>
          <p>Sorry about that. Your details are still in the form, so nothing is lost. The quickest way to reach us is a direct email, already written for you.</p>
          <div className="ctas">
            <a className="btn btn-primary" href={mailto}>
              Email Tyler instead
            </a>
            <button className="btn btn-ghost" type="button" onClick={() => formRef.current?.requestSubmit()}>
              Try again
            </button>
          </div>
        </div>
      )}
    </>
  );
}
