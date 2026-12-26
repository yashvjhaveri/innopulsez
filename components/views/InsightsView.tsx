import Link from "next/link";
import { ContactBand } from "@/components/Parts";
import { articles, type Article } from "@/lib/articles";
import { findService } from "@/lib/services";

export function InsightsView() {
  return (
    <>
      <section className="page-head shell">
        <h1>Plain advice before you spend.</h1>
        <p className="lead">
          Short guides to the decisions that come before a project: what to build, what to buy, what to automate and what to
          leave alone.
        </p>
      </section>
      <section className="band band-paper" aria-label="Articles">
        <ul className="shell article-list">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/insights/${a.slug}`}>
                <h2>{a.title}</h2>
                <p>{a.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ContactBand />
    </>
  );
}

export function ArticleView({ article: a }: { article: Article }) {
  const service = findService(a.service)!;
  const next = articles[(articles.indexOf(a) + 1) % articles.length];
  return (
    <>
      <article>
        <header className="page-head shell">
          <h1>{a.title}</h1>
          <p className="lead">{a.summary}</p>
        </header>
        <div className="band band-paper">
          <div className="shell prose-col">
            {a.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>
      <section className="band" aria-label="Read next">
        <ul className="shell picker">
          <li>
            <Link href={`/services/${service.slug}`}>
              <span>{service.line}</span>
              <strong>{service.name}</strong>
            </Link>
          </li>
          <li>
            <Link href={`/insights/${next.slug}`}>
              <span>{next.summary}</span>
              <strong>{next.title}</strong>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
