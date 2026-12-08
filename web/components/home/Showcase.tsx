"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { JobBoardMock } from "./Mocks";

type Item = {
  slug: string;
  name: string;
  line: string;
  tags: string[];
  note?: string;
  img?: { src: string; alt: string; portrait?: boolean };
};

const ITEMS: Item[] = [
  {
    slug: "sitewise",
    name: "SiteWise",
    line: "A concreting business, run from one app: jobs, pours, crews and timesheets.",
    tags: ["Custom app", "AI assistant"],
    note: "Built for one business. Not for sale.",
  },
  {
    slug: "venue-operating-system",
    name: "Venue operating system",
    line: "Bowling, arcade, cafe, parties and leagues on one live screen the owners can ask.",
    tags: ["Custom system", "AI agent", "Automations"],
    img: { src: "/work/venue-os.jpg", alt: "The venue operating system dashboard. Client details are hidden." },
  },
  {
    slug: "sticker-studio",
    name: "Custom sticker studio",
    line: "Customers design, preview and price a sticker live, then check out.",
    tags: ["Website", "Online tool"],
    img: { src: "/work/sticker-customizer.png", alt: "The live sticker customiser. Client details are hidden." },
  },
  {
    slug: "practice-website",
    name: "Private practice website",
    line: "Off monthly website-builder fees and onto a site the practice owns.",
    tags: ["Website"],
    img: { src: "/work/practice-site.jpg", alt: "The private practice website. Client details are hidden." },
  },
  {
    slug: "quote-generator",
    name: "Quote generator",
    line: "A few taps and the customer has a price. It drops into any website.",
    tags: ["Online tool"],
    img: { src: "/work/quote-calculator.png", alt: "The quote calculator with demo data.", portrait: true },
  },
];

function Visual({ it, eager = false }: { it: Item; eager?: boolean }) {
  if (!it.img)
    return (
      <div className="hx-frame illo">
        <JobBoardMock />
        <span className="hx-illo">Illustration</span>
      </div>
    );
  return (
    <div className={`hx-frame${it.img.portrait ? " portrait" : ""}`}>
      <Image src={it.img.src} alt={it.img.alt} fill sizes="(max-width: 900px) 92vw, 56vw" loading={eager ? "eager" : "lazy"} />
    </div>
  );
}

/** The work, pinned: the picture stays put while the short captions scroll past it. */
export function Showcase() {
  const [active, setActive] = useState(0);
  const caps = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    caps.current.forEach((c) => c && io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div className="hx-show">
      <div className="hx-stage" aria-hidden="true">
        {ITEMS.map((it, i) => (
          <div className={`hx-vis${i === active ? " on" : ""}`} key={it.slug}>
            <Visual it={it} eager={i === 0} />
          </div>
        ))}
        <div className="hx-dots">
          {ITEMS.map((it, i) => (
            <i key={it.slug} className={i === active ? "on" : ""} />
          ))}
        </div>
      </div>
      <div className="hx-caps">
        {ITEMS.map((it, i) => (
          <article
            className={`hx-cap${i === active ? " on" : ""}`}
            key={it.slug}
            data-i={i}
            ref={(el) => {
              caps.current[i] = el;
            }}
          >
            <div className="hx-cap-vis">
              <Visual it={it} />
            </div>
            <span className="hx-no">0{i + 1}</span>
            <h3>{it.name}</h3>
            <p>{it.line}</p>
            <div className="hx-tags">
              {it.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {it.note && <p className="hx-note">{it.note}</p>}
            <Link className="hx-link" href={`/work/${it.slug}`}>
              See the build <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
