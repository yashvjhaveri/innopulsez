"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState, type ReactNode } from "react";
import { useMedia } from "@/lib/useMedia";
import { Scene } from "./Scene";
import type { StageState } from "./scene/Blocks";

gsap.registerPlugin(useGSAP);

// Page opening with one shape, assembled from the loose field as the page loads.
export function ShapeHero({ shape, title, children }: { shape: number; title: string; children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const state = useRef<StageState>({ from: 0, to: shape, mix: shape === 0 ? 1 : 0, playing: true });
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const [playing, setPlaying] = useState(true);

  useGSAP(
    () => {
      state.current.to = shape;
      if (still || shape === 0) state.current.mix = 1;
      else gsap.fromTo(state.current, { mix: 0 }, { mix: 1, duration: 1.8, delay: 0.5, ease: "power1.inOut" });
    },
    { scope: root, dependencies: [shape, still] },
  );

  return (
    <section ref={root} data-scene className="shape-hero" data-open={shape === 0} aria-labelledby="page-title">
      <Scene state={state} still={still} />
      <div className="shell shape-hero-copy">
        <h1 id="page-title">{title}</h1>
        {children}
      </div>
      {!still && (
        <div className="shell shape-hero-toggle">
          <button
            type="button"
            className="motion-toggle"
            onClick={() => {
              state.current.playing = !playing;
              setPlaying(!playing);
            }}
          >
            {playing ? "Pause motion" : "Play motion"}
          </button>
        </div>
      )}
    </section>
  );
}
