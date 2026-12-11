"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ASK_GREETING, ASK_LIMIT, ASK_STARTERS, askById, askMatch, type AskLink } from "@/content/askwise";

type Msg = { id: number; who: "bot" | "me"; text: string; links?: AskLink[] };

const reduceMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Orb({ pulse }: { pulse?: boolean }) {
  return (
    <span className="aw-orb" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="#E8EBED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
        <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" />
      </svg>
      {pulse && <span className="aw-pulse" />}
    </span>
  );
}

/** Site-wide FAQ assistant. Scripted answers from content/askwise.ts; nothing is sent anywhere. */
export function AskWise() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 0, who: "bot", text: ASK_GREETING }]);
  const [chips, setChips] = useState<string[]>(ASK_STARTERS);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [live, setLive] = useState("");
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launchRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 250);
  }, [open]);

  function close() {
    setOpen(false);
    launchRef.current?.focus();
  }

  function later(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms));
  }

  /** Reveal the reply word by word so it reads like it is being written. */
  function reply(text: string, links: AskLink[] | undefined, next: string[]) {
    const id = nextId.current++;
    const words = text.split(" ");
    setTyping(true);
    const think = reduceMotion() ? 0 : 450 + Math.min(500, text.length * 2);
    later(() => {
      setTyping(false);
      if (reduceMotion()) {
        setMsgs((m) => [...m, { id, who: "bot", text, links }]);
        setChips(next);
        setLive(text);
        return;
      }
      setMsgs((m) => [...m, { id, who: "bot", text: words[0] }]);
      let i = 1;
      const step = () => {
        if (i >= words.length) {
          setMsgs((m) => m.map((x) => (x.id === id ? { ...x, links } : x)));
          setChips(next);
          setLive(text);
          return;
        }
        const n = Math.min(words.length, i + 2);
        const part = words.slice(0, n).join(" ");
        i = n;
        setMsgs((m) => m.map((x) => (x.id === id ? { ...x, text: part } : x)));
        later(step, 28);
      };
      later(step, 28);
    }, think);
  }

  function ask(text: string, answerId?: string) {
    const clean = text.trim().slice(0, ASK_LIMIT);
    if (!clean || typing) return;
    setMsgs((m) => [...m, { id: nextId.current++, who: "me", text: clean }]);
    setInput("");
    setChips([]);
    const pick = answerId ? askById(answerId) : undefined;
    const res = pick ? { answer: pick, text: pick.a } : askMatch(clean);
    const links = res.answer?.links ?? (res.answer ? undefined : [{ href: "/book", label: "Book a free 15 minute call" }]);
    const next = (res.answer?.next ?? ["what", "chatbot", "start"]).filter((x) => x !== res.answer?.id);
    reply(res.text, links, next);
  }

  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      ask(input);
    }
  }

  return (
    <div className={`aw${open ? " open" : ""}`} onKeyDown={(e) => e.key === "Escape" && open && close()}>
      <button ref={launchRef} type="button" className="aw-launch" aria-expanded={open} aria-controls="aw-panel" onClick={() => setOpen(true)}>
        <Orb pulse />
        Ask us anything
      </button>

      <section id="aw-panel" className="aw-panel" role="dialog" aria-modal="false" aria-label="Wise AI demo assistant" aria-hidden={!open}>
        <header className="aw-head">
          <Orb />
          <div className="aw-title">
            <b>Wise AI</b>
            <span>Demo of an assistant we build</span>
          </div>
          <button type="button" className="aw-x" aria-label="Close chat" onClick={close}>
            <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>
        </header>

        <div className="aw-log" ref={logRef}>
          {msgs.map((m) => (
            <div key={m.id} style={{ display: "contents" }}>
              <div className={`aw-msg ${m.who === "bot" ? "aw-bot" : "aw-me"}`}>{m.text}</div>
              {m.links && m.links.length > 0 && (
                <div className="aw-links">
                  {m.links.map((l) => (
                    <Link key={l.href} className="aw-link" href={l.href} onClick={() => setOpen(false)}>
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          {typing && (
            <div className="aw-typing" aria-label="Typing">
              <i />
              <i />
              <i />
            </div>
          )}
        </div>
        <p className="sr-only" aria-live="polite">
          {live}
        </p>

        {chips.length > 0 && !typing && (
          <div className="aw-chips" role="group" aria-label="Suggested questions">
            {chips.map((id) => {
              const a = askById(id);
              return a ? (
                <button key={id} type="button" className="aw-chip" onClick={() => ask(a.q, a.id)}>
                  {a.q}
                </button>
              ) : null;
            })}
          </div>
        )}

        <form
          className="aw-form"
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
        >
          <label htmlFor="aw-input" className="sr-only">
            Your question
          </label>
          <textarea id="aw-input" ref={inputRef} rows={1} maxLength={ASK_LIMIT} placeholder="Ask a question" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey} />
          <button type="submit" className="aw-send" aria-label="Send" disabled={!input.trim() || typing}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" />
            </svg>
          </button>
        </form>
        <p className="aw-foot">
          Set answers from Wise AI. Nothing you type is stored or sent. For anything else, <Link href="/book">book a call</Link>.
        </p>
      </section>
    </div>
  );
}
