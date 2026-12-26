import Link from "next/link";
import { demoFor } from "@/components/demos";
import { ContactBand } from "@/components/Parts";
import { concepts } from "@/lib/concepts";

export function WorkView() {
  return (
    <>
      <section className="page-head shell">
        <h1>Concept builds you can try.</h1>
        <div className="stack">
          <p className="lead">
            These are our own concept builds, not client projects. Each one takes a problem we see often and shows how we
            would solve it, with a working piece you can use right here.
          </p>
          <p>
            The companies and figures are invented for the demonstration. Client work will be added when we have
            permission to show it.
          </p>
        </div>
      </section>
      {concepts.map((c, i) => {
        const demo = demoFor(c.slug);
        return (
          <section key={c.slug} className={i % 2 === 0 ? "band band-paper" : "band"} aria-labelledby={`${c.slug}-concept`}>
            <div className="shell">
              <h2 id={`${c.slug}-concept`}>{c.name}</h2>
              <div className="concept">
                <div>
                  <h3>The problem</h3>
                  <p>{c.problem}</p>
                </div>
                <div>
                  <h3>What we would build</h3>
                  <p>{c.answer}</p>
                </div>
                <div>
                  <h3>Main parts</h3>
                  <ul className="ticks">
                    {c.parts.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <demo.View />
              <Link href={`/services/${c.slug}`} className="btn btn-ghost mt-8">
                Read about the service
              </Link>
            </div>
          </section>
        );
      })}
      <ContactBand />
    </>
  );
}
