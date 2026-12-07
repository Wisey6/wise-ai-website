"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { DEMO_BUSINESSES, DEMO_LIMITS, type DemoBusiness, type DemoEvent, type DemoRecord } from "@/content/demo";

type Item = { id: number; role: "user" | "assistant" | "event"; content: string };
type Phase = "ready" | "sending" | "busy" | "offline";

const BUSY = "The demo is busy. Book a call and we will show you a real one.";

function initials(name: string) {
  return name
    .replace(/^Sampleton\s+/, "")
    .split(/\s+|&/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function DemoChat() {
  const [bizId, setBizId] = useState(DEMO_BUSINESSES[0].id);
  const biz = DEMO_BUSINESSES.find((b) => b.id === bizId) as DemoBusiness;
  const [items, setItems] = useState<Item[]>(() => [{ id: 0, role: "assistant", content: DEMO_BUSINESSES[0].greeting }]);
  const [phase, setPhase] = useState<Phase>("ready");
  const [input, setInput] = useState("");
  const [notice, setNotice] = useState("");
  const [record, setRecord] = useState<DemoRecord | null>(null);
  const [announce, setAnnounce] = useState("");

  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const stick = useRef(true);
  const abortRef = useRef<AbortController | null>(null);
  const queue = useRef("");
  const target = useRef<number | null>(null);
  const raf = useRef(0);
  const fresh = useRef(false);

  const userCount = items.filter((i) => i.role === "user").length;
  const typingId = phase === "sending" ? items.at(-1)?.id : undefined;

  /* ---------- auto-scroll that follows the reply only while the reader is at the bottom ---------- */
  function onLogScroll() {
    const el = logRef.current;
    if (el) stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
  }
  useLayoutEffect(() => {
    const el = logRef.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [items, phase]);

  useEffect(() => () => {
    abortRef.current?.abort();
    cancelAnimationFrame(raf.current);
  }, []);

  /* ---------- smooth streaming: network chunks arrive in bursts, so reveal them a few characters per frame ---------- */
  function reduced() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.hidden;
  }
  function pump() {
    const q = queue.current;
    if (!q || target.current === null) {
      raf.current = 0;
      return;
    }
    const n = reduced() ? q.length : Math.max(2, Math.ceil(q.length / 12));
    const chunk = q.slice(0, n);
    queue.current = q.slice(n);
    const id = target.current;
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, content: m.content + chunk } : m)));
    raf.current = requestAnimationFrame(pump);
  }
  function push(text: string) {
    // A new bubble never starts with blank lines.
    if (fresh.current) {
      text = text.replace(/^\s+/, "");
      if (!text) return;
      fresh.current = false;
    }
    queue.current += text;
    if (!raf.current) raf.current = requestAnimationFrame(pump);
  }
  function drained() {
    return new Promise<void>((resolve) => {
      const check = () => {
        if (!queue.current) return resolve();
        if (document.hidden) {
          cancelAnimationFrame(raf.current);
          raf.current = 0;
          pump();
        }
        requestAnimationFrame(check);
      };
      check();
    });
  }

  function addItem(role: Item["role"], content: string): number {
    const id = nextId.current++;
    setItems((prev) => [...prev, { id, role, content }]);
    return id;
  }

  /** Put things back as they were before the message, with the text in the box, after a failed send. */
  function rollback(fromId: number, text: string) {
    queue.current = "";
    setItems((prev) => prev.filter((m) => m.id < fromId));
    setInput(text);
  }

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || phase !== "ready") return;
    if (text.length > DEMO_LIMITS.maxChars) {
      setNotice(`Keep it under ${DEMO_LIMITS.maxChars} characters for the demo.`);
      return;
    }
    if (userCount >= DEMO_LIMITS.maxVisitorMessages) {
      setPhase("busy");
      return;
    }
    setNotice("");
    const history = [...items.filter((i) => i.role !== "event"), { role: "user" as const, content: text }].map(({ role, content }) => ({ role, content }));
    const userId = addItem("user", text);
    target.current = addItem("assistant", "");
    fresh.current = true;
    setInput("");
    stick.current = true;
    setPhase("sending");
    setAnnounce(`${biz.name} is typing`);

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    let reply = "";
    let carded = "";
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business: biz.id, messages: history }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        rollback(userId, text);
        if (res.status === 503) setPhase("offline");
        else if (res.status === 429) setPhase("busy");
        else {
          setPhase("ready");
          setNotice(data?.error === "too_long" ? `Keep it under ${DEMO_LIMITS.maxChars} characters for the demo.` : "Something went wrong. Your message is back in the box, so try again.");
        }
        setAnnounce("");
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let failed: string | null = null;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += decoder.decode(value, { stream: true });
        const lines = buf.split("\n");
        buf = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          let ev: DemoEvent;
          try {
            ev = JSON.parse(line) as DemoEvent;
          } catch {
            continue;
          }
          if (ev.t === "text") {
            reply += ev.v;
            push(ev.v);
          } else if (ev.t === "card") {
            // Finish the words before the card, show the card, then carry on in a new bubble.
            await drained();
            setRecord(ev.v);
            carded = ev.v.title;
            addItem("event", `${ev.v.title} saved: ${ev.v.reference}`);
            target.current = addItem("assistant", "");
            fresh.current = true;
            reply += " ";
          } else if (ev.t === "error") {
            failed = ev.v;
          }
        }
      }
      await drained();
      if (failed || !reply.trim()) {
        rollback(userId, text);
        if (failed === "busy") setPhase("busy");
        else {
          setPhase("ready");
          setNotice("Something went wrong. Your message is back in the box, so try again.");
        }
        setAnnounce("");
        return;
      }
      // Drop an empty bubble left after a card with no follow-up words.
      setItems((prev) => prev.filter((m) => m.role !== "assistant" || m.content.trim() || m.id < userId));
      setAnnounce(`${biz.name}: ${reply.trim()}${carded ? ` A ${carded.toLowerCase()} card was added for the business.` : ""}`);
      setPhase(userCount + 1 >= DEMO_LIMITS.maxVisitorMessages ? "busy" : "ready");
    } catch {
      if (ctrl.signal.aborted) return;
      rollback(userId, text);
      setPhase("ready");
      setNotice("Something went wrong. Your message is back in the box, so try again.");
      setAnnounce("");
    } finally {
      target.current = null;
    }
  }

  function pick(b: DemoBusiness) {
    if (b.id === bizId) return;
    abortRef.current?.abort();
    queue.current = "";
    target.current = null;
    setBizId(b.id);
    setItems([{ id: nextId.current++, role: "assistant", content: b.greeting }]);
    setRecord(null);
    setNotice("");
    setInput("");
    setAnnounce(`Now chatting with ${b.name}, an example business.`);
    if (phase === "sending") setPhase("ready");
  }

  function restart() {
    abortRef.current?.abort();
    queue.current = "";
    target.current = null;
    setItems([{ id: nextId.current++, role: "assistant", content: biz.greeting }]);
    setRecord(null);
    setNotice("");
    // A full conversation can start again; a server-side limit cannot.
    if (phase === "sending" || (phase === "busy" && userCount >= DEMO_LIMITS.maxVisitorMessages)) setPhase("ready");
    inputRef.current?.focus();
  }

  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void send(input);
    }
  }

  // Grow the box with its text, up to a few lines.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [input]);

  const blocked = phase === "busy" || phase === "offline";
  const left = DEMO_LIMITS.maxChars - input.length;

  return (
    <div className="dm" data-phase={phase}>
      <div className="dm-pick" role="group" aria-label="Choose an example business">
        {DEMO_BUSINESSES.map((b) => (
          <button key={b.id} type="button" className="dm-biz" aria-pressed={b.id === bizId} onClick={() => pick(b)}>
            <span className="dm-ind">{b.industry}</span>
            <b>{b.name}</b>
            <span className="dm-blurb">{b.blurb}</span>
          </button>
        ))}
      </div>

      <div className="dm-grid">
        <section className="dm-chat" aria-label={`Chat with ${biz.name}`}>
          <header className="dm-head">
            <span className="dm-av" aria-hidden="true">
              {initials(biz.name)}
            </span>
            <div className="dm-who">
              <b>{biz.name}</b>
              <span>
                <i className="dm-dot" aria-hidden="true" /> Sample assistant
              </span>
            </div>
            <span className="tag-example">Example business</span>
            {userCount > 0 && (
              <button type="button" className="dm-restart" onClick={restart} aria-label="Start the conversation over">
                <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                  <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2.5V5.5h3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            )}
          </header>

          <div className="dm-log" ref={logRef} onScroll={onLogScroll} role="log" aria-live="off" aria-label="Conversation" tabIndex={0}>
            {items.map((m) =>
              m.role === "event" ? (
                <a key={m.id} className="dm-event" href="#dm-card">
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {m.content}. See what the business would see.
                </a>
              ) : m.role === "assistant" && !m.content ? (
                m.id === typingId ? (
                  <div key={m.id} className="dm-msg a dm-typing">
                    <span className="sr">{biz.name} is typing</span>
                    <i />
                    <i />
                    <i />
                  </div>
                ) : null
              ) : (
                <div key={m.id} className={`dm-msg ${m.role === "user" ? "u" : "a"}`}>
                  <span className="sr">{m.role === "user" ? "You: " : `${biz.name}: `}</span>
                  {m.content}
                </div>
              ),
            )}
          </div>

          {userCount === 0 && !blocked && (
            <div className="dm-chips" role="group" aria-label="Suggested questions">
              {biz.chips.map((c) => (
                <button
                  key={c}
                  type="button"
                  className="dm-chip"
                  disabled={phase !== "ready"}
                  onClick={() => {
                    void send(c);
                    inputRef.current?.focus();
                  }}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {blocked ? (
            <div className="dm-stop" role="status">
              <p>{phase === "offline" ? "The demo is offline right now. Book a call and we will show you one running live." : BUSY}</p>
              <div className="ctas">
                <Link className="btn btn-primary" href="/book">
                  Book a 15 minute call
                </Link>
                {phase === "busy" && userCount >= DEMO_LIMITS.maxVisitorMessages && (
                  <button type="button" className="btn btn-ghost" onClick={restart}>
                    Start over
                  </button>
                )}
              </div>
            </div>
          ) : (
            <form
              className="dm-form"
              onSubmit={(e) => {
                e.preventDefault();
                void send(input);
              }}
            >
              <label className="sr" htmlFor="dm-input">
                Message {biz.name}
              </label>
              <div className="dm-box">
                <textarea
                  id="dm-input"
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={DEMO_LIMITS.maxChars}
                  placeholder="Type your message"
                  aria-describedby="dm-hint"
                  onChange={(e) => {
                    setInput(e.target.value);
                    if (notice) setNotice("");
                  }}
                  onKeyDown={onKey}
                />
                <button className="dm-send" type="submit" disabled={phase !== "ready" || !input.trim()} aria-label="Send message">
                  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                    <path d="M3 10h13M11 4.5L16.5 10 11 15.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
              <div className="dm-meta" id="dm-hint">
                <span>Sample only. Please don&apos;t enter personal details.</span>
                <span className={`dm-keys${left < 80 ? " warn" : ""}`}>{left < 80 ? `${left} characters left` : "Enter to send, Shift+Enter for a new line"}</span>
              </div>
              {notice && (
                <p className="dm-notice" role="alert">
                  {notice}
                </p>
              )}
            </form>
          )}
          <p className="sr" aria-live="polite">
            {announce}
          </p>
        </section>

        <aside className="dm-side" id="dm-card" aria-labelledby="dm-side-h" tabIndex={-1}>
          <span className="eyebrow" id="dm-side-h">
            What the business would see
          </span>
          {record ? (
            <div className="dm-card" key={record.reference}>
              <div className="dm-card-top">
                <span className="dm-pill">{record.title}</span>
                <span className="dm-ref">{record.reference}</span>
              </div>
              <dl>
                <div>
                  <dt>Customer</dt>
                  <dd>{record.firstName}</dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>{record.phone}</dd>
                </div>
                <div>
                  <dt>Service</dt>
                  <dd>{record.service}</dd>
                </div>
                <div>
                  <dt>When</dt>
                  <dd>{record.when}</dd>
                </div>
                {record.details.map((d) => (
                  <div key={d.label}>
                    <dt>{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
                {record.notes && (
                  <div>
                    <dt>Notes</dt>
                    <dd>{record.notes}</dd>
                  </div>
                )}
              </dl>
              <p className="dm-src">Source: website assistant, just now</p>
            </div>
          ) : (
            <div className="dm-empty">
              <p>
                <b>Nothing yet.</b> Ask for a time and book in. When the assistant takes the {biz.kindLabel.toLowerCase()}, the record it creates shows up here.
              </p>
            </div>
          )}
          <p className="dm-side-note">
            In a real setup this lands straight in your calendar or job system, and the right person gets a text. In this demo it goes nowhere.
          </p>
        </aside>
      </div>
    </div>
  );
}
