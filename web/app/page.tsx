import Image from "next/image";
import Link from "next/link";
import { HomeMotion } from "@/components/home/HomeMotion";
import { AdMock, ChatMock, DashMock, JobBoardMock, SiteMock, StepsLine } from "@/components/home/Mocks";
import { Showcase } from "@/components/home/Showcase";
import { pageMeta } from "@/lib/meta";
import "./home.css";

const TITLE = "Wise AI: built inside your business, Brisbane";

export const metadata = {
  ...pageMeta({
    title: TITLE,
    description:
      "Wise AI works inside Brisbane businesses and builds what fits: custom apps, websites, AI agents, automations and campaigns. See the work, then book a call.",
    path: "/",
  }),
  title: { absolute: TITLE },
};

const KINDS = ["Custom apps", "Websites", "AI agents", "Automations", "Online tools", "Content", "Campaigns", "Business systems"];

export default function Home() {
  return (
    <div className="hx" data-dark>
      <HomeMotion />

      <section className="hx-hero">
        <div className="hx-aura" aria-hidden="true" />
        <div className="hx-wrap hx-hero-copy">
          <span className="hx-eyebrow">Forward deployed engineering · Brisbane</span>
          <h1>
            We build <em>inside</em> your business.
          </h1>
          <p>We come in, learn how you really work, and build what fits. Then we stay.</p>
          <div className="hx-ctas">
            <Link className="hx-btn" href="/book">Book a 15 minute call</Link>
            <a className="hx-btn ghost" href="#work">See the work</a>
          </div>
        </div>
        <div className="hx-collage" aria-hidden="true">
          <div className="hx-float left"><ChatMock /></div>
          <div className="hx-screen">
            <Image src="/work/venue-os.jpg" alt="" width={3200} height={2000} sizes="(max-width: 900px) 94vw, 900px" priority />
          </div>
          <div className="hx-float right"><DashMock /></div>
        </div>
      </section>

      <div className="hx-marquee" aria-hidden="true">
        <div>
          {[...KINDS, ...KINDS].map((k, i) => (
            <span key={i}>{k}</span>
          ))}
        </div>
      </div>

      <section className="hx-sec" id="work">
        <div className="hx-wrap">
          <header className="hx-head">
            <span className="hx-eyebrow">The work</span>
            <h2>Built for one business <em>at a time.</em></h2>
          </header>
          <Showcase />
          <div className="hx-center">
            <Link className="hx-btn ghost" href="/work">All case studies</Link>
          </div>
        </div>
      </section>

      <section className="hx-sec">
        <div className="hx-wrap">
          <header className="hx-head">
            <span className="hx-eyebrow">What we can build for you</span>
            <h2>Whatever the business <em>needs next.</em></h2>
          </header>
          <div className="hx-bento">
            <Link className="hx-tile hx-glow wide" href="/services/business-operating-system">
              <div className="hx-tile-vis"><JobBoardMock /></div>
              <h3>Custom apps and systems</h3>
              <p>Your whole operation on one screen.</p>
            </Link>
            <Link className="hx-tile hx-glow" href="/services/ai-agents">
              <div className="hx-tile-vis"><ChatMock /></div>
              <h3>AI agents and automations</h3>
              <p>Answered, booked and followed up. Day and night.</p>
            </Link>
            <Link className="hx-tile hx-glow" href="/work/sticker-studio">
              <div className="hx-tile-vis"><SiteMock /></div>
              <h3>Websites and online tools</h3>
              <p>Sites that quote, book and sell.</p>
            </Link>
            <Link className="hx-tile hx-glow wide" href="/services/content-and-campaigns">
              <div className="hx-tile-vis"><AdMock /></div>
              <h3>Content, brand and campaigns</h3>
              <p>Made from your real business. Never generic.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="hx-sec">
        <div className="hx-wrap">
          <header className="hx-head">
            <span className="hx-eyebrow">How we work</span>
            <h2>Engineers in the room. <em>Not a product in a box.</em></h2>
          </header>
          <StepsLine />
          <div className="hx-center">
            <Link className="hx-btn ghost" href="/how-we-work">How we work</Link>
          </div>
        </div>
      </section>

      <section className="hx-sec">
        <div className="hx-wrap hx-try hx-glow">
          <div>
            <span className="hx-eyebrow">Try it</span>
            <h2>Talk to an assistant. <em>Watch it book the job.</em></h2>
            <div className="hx-ctas">
              <Link className="hx-btn" href="/demo">Try the live demo</Link>
            </div>
          </div>
          <ChatMock big />
        </div>
      </section>

      <section className="hx-close">
        <div className="hx-aura low" aria-hidden="true" />
        <div className="hx-wrap">
          <h2>Let&apos;s build <em>yours.</em></h2>
          <p>Fifteen minutes. We will tell you plainly whether we can help.</p>
          <div className="hx-ctas">
            <Link className="hx-btn" href="/book">Book a 15 minute call</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
