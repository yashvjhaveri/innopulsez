"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, type RefObject } from "react";
import * as THREE from "three";
import { Blocks, type StageState } from "./Blocks";
import { useScenePalette } from "./palette";

type View = { at: [number, number, number]; look: [number, number, number]; shift: number; span: number };

// One camera position per formation. Shift moves the shape off centre to clear the text,
// span is how wide the shape is, so narrow screens can back up until it fits.
const views: View[] = [
  { at: [-2.5, 6.4, 21], look: [0, 3.2, 0], shift: 0, span: 0 },
  { at: [-17, 15, 28.5], look: [0, 4.8, 0], shift: 0.19, span: 17 },
  { at: [-11, 18.5, 28], look: [0, 0.4, 0], shift: 0.2, span: 19 },
  { at: [-10, 7.5, 24], look: [0, 5, 0], shift: 0.2, span: 17.5 },
  { at: [17, 19, 25], look: [0, 1.4, 0], shift: 0.2, span: 19 },
  { at: [-11, 8.5, 24], look: [0, 5.2, 0], shift: 0.2, span: 17.5 },
  { at: [-9.5, 8.4, 25], look: [0, 6, 0], shift: 0.2, span: 12.5 },
  { at: [-9, 7.5, 26], look: [0, 5.2, 0], shift: 0.2, span: 17 },
];

// On a phone the hero looks at the right of the field, where the tall beats are.
const phoneHero: View = { at: [2, 10, 27], look: [6, 6.6, 0], shift: 0, span: 0 };

function Rig({ state, still }: { state: RefObject<StageState>; still: boolean }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);
  const scene = useThree((s) => s.scene);
  const setDpr = useThree((s) => s.setDpr);
  const load = useRef({ frames: 0, time: 0 });
  const at = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const next = useRef(new THREE.Vector3());

  useFrame(({ clock }, delta) => {
    // Slower machines drop to a lower resolution once instead of stuttering.
    if (load.current.frames < 90) {
      load.current.frames++;
      if (load.current.frames > 30) load.current.time += delta;
      if (load.current.frames === 90 && load.current.time / 60 > 1 / 40) setDpr(0.8);
    }

    const { from, to, mix } = state.current;
    const t = THREE.MathUtils.smootherstep(mix, 0, 1);
    const portrait = size.width / size.height < 0.95;
    const a = portrait && from === 0 ? phoneHero : views[from];
    const b = portrait && to === 0 ? phoneHero : views[to];
    at.current.fromArray(a.at).lerp(next.current.fromArray(b.at), t);
    look.current.fromArray(a.look).lerp(next.current.fromArray(b.look), t);

    const away = (from === 0 ? 0 : 1 - t) + (to === 0 ? 0 : t);
    at.current.sub(look.current);
    if (portrait) {
      const span = THREE.MathUtils.lerp(a.span, b.span, t);
      const fit = span / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect);
      at.current.setLength(Math.max(at.current.length(), fit));
    } else {
      at.current.multiplyScalar(1 + away * Math.max(0, 1.6 - camera.aspect) * 0.8);
    }
    if (scene.fog instanceof THREE.Fog) {
      const distance = at.current.length();
      scene.fog.near = distance + 3;
      scene.fog.far = distance + 27;
    }
    if (!still && state.current.playing) {
      at.current.applyAxisAngle(THREE.Object3D.DEFAULT_UP, Math.sin(clock.elapsedTime * 0.18) * 0.06 * away);
    }
    camera.position.copy(at.current.add(look.current));
    camera.lookAt(look.current);

    const shift = a.shift + (b.shift - a.shift) * t;
    camera.setViewOffset(
      size.width,
      size.height,
      portrait ? 0 : -shift * size.width,
      portrait ? shift * size.height * 0.95 : 0,
      size.width,
      size.height,
    );
  });
  return null;
}

export default function PulseScene({
  state,
  still,
  active,
  onReady,
}: {
  state: RefObject<StageState>;
  still: boolean;
  active: boolean;
  onReady: () => void;
}) {
  const small = typeof window !== "undefined" && window.matchMedia("(max-width: 720px)").matches;
  const palette = useScenePalette();
  return (
    <Canvas
      flat
      dpr={[1, small ? 1.5 : 1.75]}
      frameloop={active ? "always" : "never"}
      camera={{ fov: 34, near: 1, far: 140 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={onReady}
      aria-hidden="true"
    >
      <color attach="background" args={[palette.ground]} />
      <fog attach="fog" args={[palette.ground, 27, 50]} />
      <directionalLight position={[-7, 12, 6]} intensity={palette.key} color={palette.keyColor} />
      <directionalLight position={[10, 4, -8]} intensity={palette.key * 0.55} color={palette.high} />
      <Rig state={state} still={still} />
      <Blocks state={state} count={small ? 2400 : 5200} reach={small ? 0.55 : 1} still={still} palette={palette} />
    </Canvas>
  );
}
