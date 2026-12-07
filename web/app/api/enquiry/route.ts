// Booking form for /book.
// POST {name, business?, phone?, email?, message?, website?(honeypot)}
//   200 {ok:true} | 400 {ok:false, error, field?} | 403 forbidden | 502 {ok:false, error:"upstream"}
// Forwards server to server to the Supabase lead-intake function, which saves the lead and emails the owner.

const SOURCE = "wise-ai.au/book";
const DEFAULT_URL = "https://adfgtlhryyyrqbbgbfmx.supabase.co/functions/v1/lead-intake";
const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const LIMITS = { name: 120, business: 160, phone: 40, email: 200, message: 1500 } as const;

/** Same rules as the old site and the lead-intake function: +61... / +<intl>, or null. */
function normalisePhone(raw: string): string | null {
  if (!raw) return null;
  let p = raw.replace(/[\s\-().]/g, "");
  if (/^\+6104\d{8}$/.test(p)) p = "+61" + p.slice(4);
  else if (/^04\d{8}$/.test(p)) p = "+61" + p.slice(1);
  else if (/^614\d{8}$/.test(p)) p = "+" + p;
  return /^\+\d{8,15}$/.test(p) ? p : null;
}

function clean(v: unknown, max: number): string {
  return typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max) : "";
}

function reply(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    return new URL(origin).host === (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return reply(403, { ok: false, error: "forbidden" });

  const raw = await req.text().catch(() => "");
  if (raw.length > 10_000) return reply(400, { ok: false, error: "too_long" });
  let b: Record<string, unknown> = {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) b = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, error: "bad_request" });
  }

  // Honeypot: a person never sees this field. Say thanks and drop it.
  if (clean(b.website, 500)) return reply(200, { ok: true });

  const name = clean(b.name, LIMITS.name);
  const business = clean(b.business, LIMITS.business);
  const rawPhone = clean(b.phone, LIMITS.phone);
  const email = clean(b.email, LIMITS.email).toLowerCase();
  const message = clean(b.message, LIMITS.message);
  const phone = normalisePhone(rawPhone);

  if (!name) return reply(400, { ok: false, error: "name_required", field: "name" });
  if (!email && !rawPhone) return reply(400, { ok: false, error: "contact_required", field: "phone" });
  if (email && !EMAIL.test(email)) return reply(400, { ok: false, error: "invalid_email", field: "email" });
  // A number we can't read is kept in the note, but then we need an email to reply to.
  if (rawPhone && !phone && !email) return reply(400, { ok: false, error: "invalid_phone", field: "phone" });

  const phoneNote = rawPhone && !phone ? ` Phone as typed: ${rawPhone}.` : "";
  const payload = {
    name,
    email: email || null,
    phone,
    business: business || null,
    source: SOURCE,
    summary: `Asked for a call from the booking page.${phoneNote}${message ? ` What is eating their week: ${message}` : ""}`,
    website: "",
  };

  try {
    const res = await fetch(process.env.LEAD_INTAKE_URL?.trim() || DEFAULT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (res.ok && data?.ok !== false) return reply(200, { ok: true });
    console.error("lead-intake rejected", res.status);
  } catch (e) {
    console.error("lead-intake unreachable", e instanceof Error ? e.message : e);
  }
  return reply(502, { ok: false, error: "upstream" });
}
