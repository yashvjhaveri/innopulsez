import Link from "next/link";

export function Faqs({ items, title }: { items: { q: string; a: string }[]; title: string }) {
  return (
    <section className="band" aria-labelledby="faq-title">
      <div className="shell split">
        <h2 id="faq-title">{title}</h2>
        <div className="faqs">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactBand({ service }: { service?: string }) {
  return (
    <section className="band band-strong" aria-labelledby="ask-title">
      <div className="shell split">
        <h2 id="ask-title">Tell us what is slowing you down.</h2>
        <div className="stack">
          <p>
            A few lines are enough. We will reply with questions, a first opinion on what would help, and an honest answer
            if we are not the right team for it.
          </p>
          <Link href={service ? `/contact?service=${service}` : "/contact"} className="btn">
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
