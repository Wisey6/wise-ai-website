"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/site";

/**
 * The top bar and the page behaviours that depend on the browser: scroll reveals and the bar's
 * colour (white text over a dark hero band, ink on white everywhere else).
 */
export function SiteChrome() {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  // The menu is open only for the page it was opened on, so it closes itself on navigation.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-r]:not(.in)"));
    let io: IntersectionObserver | null = null;
    if (reduce || !("IntersectionObserver" in window)) els.forEach((e) => e.classList.add("in"));
    else {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            const t = e.target as HTMLElement;
            const sibs = Array.from(t.parentElement?.children ?? []).filter((c) => c.hasAttribute("data-r"));
            t.style.transitionDelay = `${Math.max(0, sibs.indexOf(t)) * 0.08}s`;
            t.classList.add("in");
            io!.unobserve(t);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      els.forEach((e) => io!.observe(e));
    }

    const hero = document.querySelector<HTMLElement>(".hero");
    const owl = document.querySelector<HTMLElement>(".owl-stage");
    let ticking = false;
    const paint = () => {
      ticking = false;
      const el = nav.current;
      if (!el) return;
      // A page marked data-dark keeps the dark bar all the way down.
      const darkPage = !!document.querySelector("[data-dark]");
      const overHero = darkPage || (hero ? hero.getBoundingClientRect().bottom > 56 : false);
      el.classList.toggle("light", !overHero);
      el.classList.toggle("dark-glass", overHero && window.scrollY > 8);
      if (!reduce && owl) {
        const y = Math.min(window.scrollY, window.innerHeight);
        owl.style.transform = `translateY(${y * 0.28}px) scale(${1 - (y / window.innerHeight) * 0.12})`;
        owl.style.opacity = String(1 - (y / window.innerHeight) * 0.9);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(paint);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    paint();
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [path]);

  return (
    <nav className={`site-nav light${open ? " open" : ""}`} ref={nav} aria-label="Main">
      <Link href="/" className="brand" aria-label="Wise AI home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Wise AI" width={112} height={28} />
      </Link>
      <button className="burger" aria-expanded={open} aria-controls="site-links" onClick={() => setOpenAt(open ? null : path)}>
        <span className="sr">Menu</span>
        <i aria-hidden="true" />
      </button>
      <div className="links" id="site-links">
        {NAV.map((n) => (
          <Link key={n.href} className="l" href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>
            {n.label}
          </Link>
        ))}
        <Link className="cta" href="/book">
          Book a call
        </Link>
      </div>
    </nav>
  );
}
