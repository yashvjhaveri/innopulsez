import { ContactBand, Faqs } from "@/components/Parts";
import { ShapeHero } from "@/components/ShapeHero";
import { processSteps } from "@/lib/content";
import Link from "next/link";

const faqs = [
  { q: "How long does a project take?", a: "It depends on the scope, and anyone who answers before looking is guessing. After the mapping step you receive dates for each stage, and we tell you as soon as anything threatens them." },
  { q: "What if we change our mind halfway?", a: "That is normal. Because the work is split into stages, we can reorder or replace what has not started yet. We tell you what the change does to cost and dates before you decide." },
  { q: "How much of our time will it take?", a: "Most in the mapping and prototype steps, when your knowledge matters most. During the build we need short, regular reviews and one person who can make decisions." },
];

export function ProcessView() {
  return (
    <>
      <ShapeHero shape={2} title="Six steps, and no surprises between them.">
        <p>
          Good software comes from understanding the work first and building in pieces small enough to check. Here is what
          happens at each step, what we need from you and what you receive.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link href="/contact" className="btn">
            Book a first talk
          </Link>
          <a href="#steps" className="btn btn-ghost">
            Read the steps
          </a>
        </div>
      </ShapeHero>
      <section id="steps" className="band band-paper" aria-label="The six steps">
        <ol className="shell process">
          {processSteps.map((s) => (
            <li key={s.name}>
              <h2>{s.name}</h2>
              <div className="stack">
                <p className="lead">{s.short}</p>
                <p>{s.text}</p>
                <dl>
                  <div>
                    <dt>We need from you</dt>
                    <dd>{s.you}</dd>
                  </div>
                  <div>
                    <dt>You receive</dt>
                    <dd>{s.get}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <Faqs title="About time and changes" items={faqs} />
      <ContactBand />
    </>
  );
}
