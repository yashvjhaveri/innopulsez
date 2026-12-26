import Link from "next/link";
import { BuildStory } from "@/components/BuildStory";
import { ContactBand, Faqs } from "@/components/Parts";
import { homeFaqs, processSteps } from "@/lib/content";
import { services } from "@/lib/services";

export function HomeView() {
  return (
    <>
      <BuildStory />

      <section className="band band-paper" aria-labelledby="services-title">
        <div className="shell">
          <div className="split head">
            <h2 id="services-title">Seven services, one set of hands.</h2>
            <p>
              Take one piece or the whole system. The people who plan it are the people who build it, so your website, your
              ERP and your dashboards are designed to talk to each other from the first day.
            </p>
          </div>
          <ul className="service-list">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>
                  <span className="service-name">{s.name}</span>
                  <span className="service-text">
                    <span>{s.line}</span>
                    <span className="service-more">
                      Includes {s.builds.slice(0, 3).map((b) => b.name.toLowerCase()).join(", ")} and more.
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band" aria-labelledby="why-title">
        <div className="shell">
          <div className="split head">
            <h2 id="why-title">Why one team beats five suppliers.</h2>
            <p>
              When a website, a stock system and a set of reports come from different companies, someone has to make them
              agree. That someone is usually you. We take on the joins as well as the parts.
            </p>
          </div>
          <div className="reasons">
            <div className="reason-wide">
              <h3>One conversation</h3>
              <p>
                You explain your business once. The same people carry that knowledge from the first drawing to the last fix,
                and there is never a debate about whose fault a problem is.
              </p>
            </div>
            <div>
              <h3>Parts that fit</h3>
              <p>Shared data, shared sign-in and shared design, planned together instead of patched together later.</p>
            </div>
            <div>
              <h3>Stages, not leaps</h3>
              <p>Every stage delivers something usable. You can pause, change course or carry on after each one.</p>
            </div>
            <div className="reason-wide">
              <h3>Yours to keep</h3>
              <p>
                The code, the accounts and the data are in your name. If you ever want to continue without us, the
                documentation is there for the next developer.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-paper" aria-labelledby="process-title">
        <div className="shell split">
          <div className="stack sticky-head">
            <h2 id="process-title">From first call to working system.</h2>
            <p>You always know which step you are in, what we need from you and what you will get at the end of it.</p>
            <Link href="/process" className="btn">
              See the full process
            </Link>
          </div>
          <ol className="step-list">
            {processSteps.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faqs title="Questions we expect." items={homeFaqs} />
      <ContactBand />
    </>
  );
}
