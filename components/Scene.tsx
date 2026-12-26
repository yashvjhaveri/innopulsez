"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { StageState } from "./scene/Blocks";

const PulseScene = dynamic(() => import("./scene/PulseScene"), { ssr: false });

// If the browser can't run WebGL the page simply carries on without the scene.
class SceneGuard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function Scene({ state, still }: { state: RefObject<StageState>; still: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [ready, setReady] = useState(false);

  // No point drawing frames once the scene has scrolled away.
  useEffect(() => {
    if (!box.current) return;
    const watch = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={box} className="scene-canvas" data-ready={ready}>
      <SceneGuard>
        <PulseScene state={state} still={still} active={active} onReady={() => setReady(true)} />
      </SceneGuard>
    </div>
  );
}
