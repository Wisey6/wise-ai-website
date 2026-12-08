"use client";

import { useEffect } from "react";

/**
 * Browser-only behaviour for the homepage: starts each illustration when it scrolls into view
 * (adds "play" to [data-play]) and moves the soft glow on cards under the pointer.
 */
export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".hx");
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-play]"));
    let io: IntersectionObserver | null = null;
    if (!("IntersectionObserver" in window)) els.forEach((e) => e.classList.add("play"));
    else {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) e.target.classList.add("play");
        },
        { threshold: 0.3 },
      );
      els.forEach((e) => io!.observe(e));
    }
    const onMove = (ev: PointerEvent) => {
      const card = (ev.target as HTMLElement | null)?.closest<HTMLElement>(".hx-glow");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      card.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    root.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io?.disconnect();
      root.removeEventListener("pointermove", onMove);
    };
  }, []);
  return null;
}
