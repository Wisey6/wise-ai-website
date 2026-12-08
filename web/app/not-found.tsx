import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="phead wrap">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="h-xl">
          That page has moved. <span className="dim">Or never existed.</span>
        </h1>
        <p className="lede">The site was rebuilt recently, so some old links have changed. These will get you where you were going.</p>
        <div className="ctas">
          <Link className="btn btn-primary" href="/">Go to the homepage</Link>
          <Link className="btn btn-ghost" href="/book">Book a 15 minute call</Link>
        </div>
      </div>
    </section>
  );
}
