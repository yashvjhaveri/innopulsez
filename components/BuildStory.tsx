"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/services";
import { useMedia } from "@/lib/useMedia";
import { Scene } from "./Scene";
import type { StageState } from "./scene/Blocks";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function BuildStory() {
  const root = useRef<HTMLDivElement>(null);
  const state = useRef<StageState>({ from: 0, to: 1, mix: 0, playing: true });
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    state.current.playing = playing;
  }, [playing]);

  useGSAP(
    () => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root.current);
      const read = () => {
        const mid = window.innerHeight / 2;
        const centres = panels.map((el) => {
          const r = el.getBoundingClientRect();
          return r.top + r.height / 2 - mid;
        });
        let p = 0;
        for (let i = 0; i < centres.length - 1; i++) {
          if (centres[i] > 0) break;
          p = i + gsap.utils.clamp(0, 1, -centres[i] / (centres[i + 1] - centres[i]));
        }
        // Hold each shape for a while, then morph between the two.
        const from = Math.min(Math.floor(p), panels.length - 2);
        const part = p - from;
        state.current.from = from;
        state.current.to = from + 1;
        state.current.mix = still ? Math.round(part) : gsap.utils.clamp(0, 1, (part - 0.26) / 0.48);
        setCurrent(Math.round(p));
      };
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: read,
        onRefresh: read,
      });
      read();

      if (still) return;
      panels.slice(1).forEach((el) => {
        const copy = el.querySelector("[data-copy]");
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top 45%", end: "bottom 55%", scrub: true },
          })
          .fromTo(copy, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" })
          .to(copy, { autoAlpha: 1, duration: 0.6 })
          .to(copy, { autoAlpha: 0, y: -48, duration: 0.2, ease: "power2.in" });
      });
    },
    { scope: root, dependencies: [still], revertOnUpdate: true },
  );

  return (
    <div ref={root} data-scene className="scene-root">
      <Scene state={state} still={still} />

      <div className="scene-copy">
        <section data-panel className="hero shell" aria-labelledby="hero-title">
          <h1 id="hero-title">One team builds everything you run on.</h1>
          <p className="hero-line">
            Innopulsez designs, builds and connects the software behind a business: custom tools, ERPs, automation,
            dashboards, websites, apps and AI agents.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn">
              Start a project
            </Link>
            <a href={`#${services[0].slug}`} className="btn btn-ghost">
              See what we build
            </a>
          </div>
        </section>

        {services.map((s) => (
          <section key={s.slug} id={s.slug} data-panel className="stage shell" aria-labelledby={`${s.slug}-title`}>
            <div data-copy className="stage-copy">
              <h2 id={`${s.slug}-title`}>{s.stageTitle}</h2>
              <p>{s.stageBody}</p>
              <ul className="ticks">
                {s.examples.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
              <Link href={`/services/${s.slug}`} className="btn btn-ghost">
                Explore {s.name === "AI agents" || s.name === "ERP systems" ? s.name : s.name.toLowerCase()}
              </Link>
            </div>
          </section>
        ))}
      </div>

      <div className="scene-bar">
        <div className="shell flex items-center justify-between gap-6">
          <ol className="stage-list" aria-label="What we build">
            {services.map((s, i) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} aria-current={current === i + 1 ? "step" : undefined}>
                  {s.short}
                </a>
              </li>
            ))}
          </ol>
          {!still && (
            <button type="button" className="motion-toggle ml-auto" onClick={() => setPlaying(!playing)}>
              {playing ? "Pause motion" : "Play motion"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
