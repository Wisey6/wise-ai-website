import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Close, PageHead } from "@/components/blocks";
import { JsonLd } from "@/components/JsonLd";
import { ARTICLES, formatDate, getArticle } from "@/content/articles";
import { pageMeta } from "@/lib/meta";
import { articleSchema } from "@/lib/schema";
import "../../reading.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return pageMeta({ title: a.metaTitle, description: a.description, path: `/articles/${a.slug}`, type: "article" });
}

// Every slug is prerendered by generateStaticParams. The page reads its slug at the top so an
// unknown slug returns a real 404; that means it cannot share one prefetch shell across links.
export const instant = false;

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  const { default: Post } = await import(`@/content/articles/${a.slug}.mdx`);
  const path = `/articles/${a.slug}`;
  const related = [a.related.service, a.related.proof, { href: "/book", label: "Book a 15 minute call", note: "Tell us how your week really runs" }];

  return (
    <>
      <JsonLd data={articleSchema({ title: a.title, description: a.description, path, date: a.date, updated: a.updated })} />
      <PageHead eyebrow="Article" title={a.title} trail={[{ name: "Articles", path: "/articles" }, { name: a.crumb, path }]}>
        <p className="ar-meta" data-r>
          <span>
            <time dateTime={a.date}>{formatDate(a.date)}</time>
          </span>
          <span>By Wise AI</span>
          <span>{a.readingTime} min read</span>
        </p>
      </PageHead>

      <article className="prose">
        <Post />
      </article>

      <aside className="ar-related" aria-labelledby="related-h">
        <div className="box" data-r>
          <h2 id="related-h">Where to next</h2>
          <ul className="wk-links">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href}>
                  <span>
                    {r.label}
                    <small>{r.note}</small>
                  </span>
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <Close />
    </>
  );
}
