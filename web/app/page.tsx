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

// Real builds only. Client details are hidden in every screenshot.
const WORK = [
  { slug: "venue-operating-system", src: "/work/venue-os.jpg", name: "A venue on one screen", line: "Bookings, takings and rosters in one place the owners can ask.", wide: true },
  { slug: "sticker-studio", src: "/work/sticker-customizer.png", name: "A shop that quotes itself", line: "Customers design, price and pay without a phone call." },
  { slug: "practice-website", src: "/work/practice-site.jpg", name: "A site the practice owns", line: "No more monthly website-builder fees." },
];

const WINS = [
  "Calls answered and jobs booked while you work.",
  "Quotes and invoices out the same day.",
  "One screen that shows how the business is going.",
  "Marketing that sounds like you, not like everyone else.",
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
          <HeroVideo />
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

      <section className="hm-sec">
        <div className="hm-wrap">
          <header className="hm-head" data-r>
            <h2>We do not sell you software and leave.</h2>
            <p>We work alongside you, in your business, and build around how you already work.</p>
          </header>
          <div className="hm-work">
            {WORK.map((w) => (
              <Link className={`hm-card${w.wide ? " wide" : ""}`} href={`/work/${w.slug}`} key={w.slug} data-r>
                <div className="hm-shot">
                  <Image src={w.src} alt={`${w.name}: a real build. Client details are hidden.`} fill sizes="(max-width: 900px) 92vw, 60vw" />
                </div>
                <h3>{w.name}</h3>
                <p>{w.line}</p>
              </Link>
            ))}
          </div>
          <p className="hm-more" data-r>
            <Link href="/work">See all the work</Link>
          </p>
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

      <section className="hm-sec">
        <div className="hm-wrap hm-wins">
          <h2 data-r>What you get.</h2>
          <ul>
            {WINS.map((w) => (
              <li key={w} data-r>{w}</li>
            ))}
          </ul>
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
