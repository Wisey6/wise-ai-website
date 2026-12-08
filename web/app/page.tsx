import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/home/HeroVideo";
import { pageMeta } from "@/lib/meta";
import "./home.css";

const TITLE = "Wise AI: get your evenings back | Brisbane";

export const metadata = {
  ...pageMeta({
    title: TITLE,
    description:
      "We come into your Brisbane business, find the admin eating your week, and build the system that does it for you. Then we stay. Book a free 15 minute call.",
    path: "/",
  }),
  title: { absolute: TITLE },
};

// What we do, shown with real things only. Client details are hidden in every screenshot.
const DO = [
  { href: "/work/venue-operating-system", src: "/work/venue-os.jpg", name: "Custom apps and systems", line: "Your whole business on one screen. This one runs a family entertainment venue.", tag: "Real build", wide: true, top: false },
  { href: "/demo", src: "/work/assistant-demo.png", name: "AI assistants and automations", line: "Answers enquiries and books the job while you work. Try this one yourself.", tag: "Live demo", wide: false, top: true },
  { href: "/work/sticker-studio", src: "/work/sticker-customizer.png", name: "Websites and online tools", line: "Sites that quote, book and sell. This one prices custom stickers live.", tag: "Real build", wide: false, top: false },
];

export default function Home() {
  return (
    <div className="hm">
      <section className="hm-hero">
        <div className="hm-wrap hm-hero-grid">
          <div>
            <h1>Get your evenings back.</h1>
            <p className="hm-lede">We come into your business, find the admin eating your week, and build the system that does it for you.</p>
            <Link className="hm-btn" href="/book">Book a 15 minute call</Link>
            <p className="hm-small">Free. No pitch. We tell you plainly if we can help.</p>
          </div>
          <HeroVideo video={{ wide: "/video/wise-ai-film-wide.mp4", tall: "/video/wise-ai-film-tall.mp4", poster: "/video/wise-ai-film-poster.jpg" }} />
        </div>
      </section>

      <section className="hm-sec hm-do">
        <div className="hm-wrap">
          <header className="hm-head" data-r>
            <h2>What we do.</h2>
            <p>Four things, all built around how your business already works.</p>
          </header>
          <div className="hm-work">
            {DO.map((w) => (
              <Link className={`hm-card${w.wide ? " wide" : ""}`} href={w.href} key={w.name} data-r>
                <div className={`hm-shot${w.top ? " pad" : ""}`}>
                  <Image src={w.src} alt={`${w.name}. ${w.tag}.`} fill sizes="(max-width: 900px) 92vw, 60vw" />
                  <span className="hm-tag">{w.tag}</span>
                </div>
                <h3>{w.name}</h3>
                <p>{w.line}</p>
              </Link>
            ))}
            <Link className="hm-card wide hm-words" href="/services/content-and-campaigns" data-r>
              <div>
                <h3>Content, brand and ad campaigns</h3>
                <p>Marketing made from your real jobs, your people and what you stand for. Nothing generic, nothing that looks machine-made.</p>
              </div>
              <span>How it works →</span>
            </Link>
          </div>
          <p className="hm-more" data-r>
            <Link href="/work">See all the work</Link>
          </p>
        </div>
      </section>

      <section className="hm-problem">
        <div className="hm-wrap">
          <ul>
            <li data-r>The phone rings while you are on the tools.</li>
            <li data-r>Quotes and invoices wait until Sunday night.</li>
            <li data-r>The same job gets typed into three places.</li>
          </ul>
          <p data-r>You did not start a business to do paperwork.</p>
        </div>
      </section>

      <section className="hm-sec hm-guide">
        <div className="hm-wrap">
          <h2 data-r>We do not sell you software and leave.</h2>
          <p data-r>We work alongside you, in your business, and build around how you already work.</p>
        </div>
      </section>

      <section className="hm-sec hm-plan">
        <div className="hm-wrap">
          <header className="hm-head" data-r>
            <h2>Three steps.</h2>
          </header>
          <ol>
            <li data-r>
              <span>1</span>
              <h3>We visit.</h3>
              <p>One day on site, watching how the work really gets done.</p>
            </li>
            <li data-r>
              <span>2</span>
              <h3>We build.</h3>
              <p>Your first system, running on your own accounts.</p>
            </li>
            <li data-r>
              <span>3</span>
              <h3>We stay.</h3>
              <p>We keep it working and keep it up to date.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="hm-close">
        <div className="hm-wrap">
          <p className="hm-cost" data-r>Every week it stays the same, the work you are best at waits behind the work you hate.</p>
          <h2 data-r>Let&apos;s get your week back.</h2>
          <Link className="hm-btn" href="/book" data-r>Book a 15 minute call</Link>
        </div>
      </section>
    </div>
  );
}
