import Link from "next/link";
import { Close, PageHead, Section } from "@/components/blocks";
import { ARTICLES, formatDate } from "@/content/articles";
import { pageMeta } from "@/lib/meta";
import "../reading.css";

export const metadata = pageMeta({
  title: "Articles: straight answers for business owners",
  description:
    "Plain answers to the questions Brisbane business owners ask about AI, automation and custom software: what it costs, what fits, and what to watch out for.",
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <>
      <PageHead
        eyebrow="Articles"
        title="Straight answers."
        dim="For busy owners."
        lede="The questions we hear from business owners about AI, automation and custom software, answered plainly. No hype, and no prices: cost depends on scope and is agreed before any work starts."
        trail={[{ name: "Articles", path: "/articles" }]}
      />
      <Section tight>
        <ol className="ar-list" reversed>
          {ARTICLES.map((a) => (
            <li key={a.slug} data-r>
              <Link href={`/articles/${a.slug}`}>
                <p className="ar-meta">
                  <span>
                    <time dateTime={a.date}>{formatDate(a.date)}</time>
                  </span>
                  <span>{a.readingTime} min read</span>
                </p>
                <h2>{a.title}</h2>
                <p>{a.description}</p>
                <span className="more">Read the article →</span>
              </Link>
            </li>
          ))}
        </ol>
      </Section>
      <Close />
    </>
  );
}
