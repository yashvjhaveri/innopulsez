import { ContactBand } from "@/components/Parts";
import { ShapeHero } from "@/components/ShapeHero";
import Link from "next/link";

const beliefs = [
  { name: "Understand first", text: "We would rather spend a day watching the work than a month building the wrong thing. The people who do the job know things no brief contains." },
  { name: "Say it plainly", text: "You should never need a translator to talk to your own developers. We explain choices in ordinary words, including the ones that are not in our favour." },
  { name: "Build the smaller thing", text: "The best solution is often less software. We look for the smallest build that removes the problem, then add only what proves useful." },
  { name: "Leave it in good order", text: "Clear code, written guides and accounts in your name. Whoever works on it next, us or someone else, should be glad of what they find." },
];

export function AboutView() {
  return (
    <>
      <ShapeHero shape={0} title="We build the systems behind the business.">
        <p>
          Innopulsez is a technology company based in the United States. We take on the whole job: working out what is needed,
          designing it, building it and keeping it running.
        </p>
      </ShapeHero>
      <section className="band band-paper" aria-labelledby="story-title">
        <div className="shell split">
          <h2 id="story-title">From automation to everything around it.</h2>
          <div className="stack">
            <p className="lead">Innopulsez began with AI automation: agents, chatbots and connections between tools.</p>
            <p>
              Automation has a way of showing what lies beneath it. To move an order from one system to the next, you have
              to understand both systems, the people who use them and the spreadsheet in between. Often the real answer was
              not another connection but a better tool, a shared record or a clearer screen.
            </p>
            <p>
              So we widened the work. Today we design and build custom software, ERPs, dashboards, websites and apps as well
              as the automation that ties them together. The aim has not changed: less time spent moving information, and
              more time spent using it.
            </p>
          </div>
        </div>
      </section>
      <section className="band" aria-labelledby="lead-title">
        <div className="shell split">
          <h2 id="lead-title">35+ years of combined experience.</h2>
          <div className="stack">
            <p className="lead">
              That experience includes management and board roles, so we look at a project the way the people paying for it do.
            </p>
            <p>
              We ask what a system is for, who has to live with it and what it needs to earn back before we talk about how to
              build it. Business questions and technical ones belong in the same conversation.
            </p>
            <div className="leader">
              <h3>Dr. Kamlesh Jhaveri</h3>
              <p>Chief Executive Officer &amp; Managing Director</p>
            </div>
          </div>
        </div>
      </section>
      <section className="band band-paper" aria-labelledby="beliefs-title">
        <div className="shell">
          <h2 id="beliefs-title">How we like to work</h2>
          <dl className="builds builds-pair">
            {beliefs.map((b) => (
              <div key={b.name}>
                <dt>{b.name}</dt>
                <dd>{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="band" aria-labelledby="fit-title">
        <div className="shell split">
          <h2 id="fit-title">Who we work best with.</h2>
          <div className="stack">
            <p className="lead">
              Small and mid-sized businesses that have outgrown their tools but do not want a department to run new ones.
            </p>
            <p>
              You do not need a specification or a technical team. You need a problem worth solving, someone who can make
              decisions and a willingness to show us how things really work today.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/services" className="btn">
                See all services
              </Link>
              <Link href="/process" className="btn btn-ghost">
                See how we work
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
