import Link from "next/link";
import { ContactBand } from "@/components/Parts";
import { ShapeHero } from "@/components/ShapeHero";
import { services } from "@/lib/services";

export function ServicesView() {
  return (
    <>
      <ShapeHero shape={1} title="Seven ways to take work off your plate.">
        <p>
          Start with the problem that costs you most. Each service stands on its own, and all of them are built to connect
          with the others when you are ready for the next step.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn">
            Start a project
          </Link>
          <a href="#pick" className="btn btn-ghost">
            Help me choose
          </a>
        </div>
      </ShapeHero>

      <section className="band band-paper" aria-label="All services">
        <div className="shell service-rows">
          {services.map((s) => (
            <article key={s.slug} className="split">
              <div className="stack">
                <h2>{s.name}</h2>
                <Link href={`/services/${s.slug}`} className="btn">
                  Read about {/^(AI|ERP)/.test(s.name) ? s.name : s.name.toLowerCase()}
                </Link>
              </div>
              <div className="stack">
                <p className="lead">{s.intro[0]}</p>
                <p>{s.intro[1]}</p>
                <ul className="ticks two">
                  {s.builds.map((b) => (
                    <li key={b.name}>{b.name}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="pick" className="band" aria-labelledby="pick-title">
        <div className="shell">
          <div className="split head">
            <h2 id="pick-title">Which of these sounds like you?</h2>
            <p>Find the line that feels familiar. It leads to the service that usually fixes it.</p>
          </div>
          <ul className="picker">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <span>{s.signs[0]}</span>
                  <strong>{s.name}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
