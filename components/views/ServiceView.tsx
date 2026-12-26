import Link from "next/link";
import { demoFor } from "@/components/demos";
import { ContactBand, Faqs } from "@/components/Parts";
import { ShapeHero } from "@/components/ShapeHero";
import { findService, type Service } from "@/lib/services";

export function ServiceView({ service: s }: { service: Service }) {
  const demo = demoFor(s.slug);
  return (
    <>
      <ShapeHero shape={s.shape} title={s.title}>
        <p>{s.line}</p>
        <div className="flex flex-wrap gap-4">
          <Link href={`/contact?service=${s.slug}`} className="btn">
            Start a project
          </Link>
          <a href="#builds" className="btn btn-ghost">
            See what we build
          </a>
        </div>
      </ShapeHero>

      <section className="band band-paper" aria-labelledby="signs-title">
        <div className="shell split">
          <div className="stack">
            {s.intro.map((p, i) => (
              <p key={p} className={i === 0 ? "lead" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <div className="signs">
            <h2 id="signs-title">Signs you need this</h2>
            <ul className="ticks">
              {s.signs.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {demo && (
        <section className="band" aria-labelledby="demo-title">
          <div className="shell">
            <div className="split head">
              <h2 id="demo-title">{demo.title}</h2>
              <p>{demo.text}</p>
            </div>
            <demo.View />
          </div>
        </section>
      )}

      <section id="builds" className={demo ? "band band-paper" : "band"} aria-labelledby="builds-title">
        <div className="shell">
          <h2 id="builds-title">What we build</h2>
          <dl className="builds">
            {s.builds.map((b) => (
              <div key={b.name}>
                <dt>{b.name}</dt>
                <dd>{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={demo ? "band" : "band band-paper"} aria-labelledby="steps-title">
        <div className="shell split">
          <div className="stack sticky-head">
            <h2 id="steps-title">How the work runs</h2>
            <h3>What you have at the end</h3>
            <ul className="ticks">
              {s.handover.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
          <ol className="step-list">
            {s.steps.map((x) => (
              <li key={x.name}>
                <h3>{x.name}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faqs title="Common questions" items={s.faqs} />

      <section className="band band-paper" aria-labelledby="next-title">
        <div className="shell">
          <h2 id="next-title">Works well with</h2>
          <ul className="picker">
            {s.related.map((slug) => {
              const r = findService(slug)!;
              return (
                <li key={slug}>
                  <Link href={`/services/${slug}`}>
                    <span>{r.line}</span>
                    <strong>{r.name}</strong>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <ContactBand service={s.slug} />
    </>
  );
}
