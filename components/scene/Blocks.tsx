"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, type RefObject } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildFormationTexture, rowsFor, TEXTURE_WIDTH } from "./formations";
import type { ScenePalette } from "./palette";

export type StageState = {
  // The formation being left, the one being built and how far along that is.
  from: number;
  to: number;
  mix: number;
  playing: boolean;
};

const RIPPLES = 4;

const vertexHead = /* glsl */ `
uniform sampler2D tBlocks;
uniform int uRows;
uniform int uFrom;
uniform int uTo;
uniform float uMix;
uniform float uHead;
uniform float uTrail;
uniform float uReach;
uniform float uTime;
uniform vec4 uRipples[${RIPPLES}];
attribute float aIndex;
attribute float aSeed;
varying float vTone;
varying float vGlow;
varying float vLift;

float bump(float x, float at, float w) {
  float d = (x - at) / w;
  return exp(-d * d);
}

// One heartbeat, x from 0 to 1.
float beat(float x) {
  return bump(x, 0.26, 0.05) * 0.16
    - bump(x, 0.40, 0.026) * 0.24
    + bump(x, 0.48, 0.034) * 1.0
    - bump(x, 0.565, 0.03) * 0.42
    + bump(x, 0.75, 0.065) * 0.26;
}

void place(int shape, out vec3 pos, out vec3 size, out float tone, out float glow) {
  int id = int(aIndex + 0.5);
  ivec2 cell = ivec2(id % ${TEXTURE_WIDTH}, id / ${TEXTURE_WIDTH});
  vec4 a = texelFetch(tBlocks, cell + ivec2(0, shape * 2 * uRows), 0);
  vec4 b = texelFetch(tBlocks, cell + ivec2(0, (shape * 2 + 1) * uRows), 0);
  pos = a.xyz;
  size = b.xyz;
  tone = b.w;
  glow = 0.0;

  if (shape == 0) {
    float behind = fract(uHead - a.w);
    float trail = exp(-behind * uTrail) * smoothstep(0.0, 0.012, behind);
    float line = a.z - 1.0;
    float near = exp(-line * line / 0.5);
    float wave = beat(fract(a.x / 12.0 + 0.04));
    // Beats grow to the right, where the sky is clear of the headline.
    float reach = mix(2.6, 9.0, smoothstep(-5.0, 9.0, a.x));
    pos.y += wave * near * trail * reach * uReach;
    pos.y += sin(a.x * 0.32 + uTime * 0.5) * cos(a.z * 0.42 - uTime * 0.36) * 0.22;
    glow = smoothstep(0.12, 0.5, near * sqrt(trail) * (0.55 + abs(wave) * 1.6));
    for (int i = 0; i < ${RIPPLES}; i++) {
      float age = uTime - uRipples[i].z;
      if (age < 0.0 || age > 3.0) continue;
      float d = distance(a.xz, uRipples[i].xy) - age * 7.0;
      float ring = exp(-d * d * 0.9) * (1.0 - age / 3.0);
      pos.y += ring * 1.3;
      glow += smoothstep(0.25, 0.8, ring);
    }
  } else if (a.w >= 0.0) {
    float behind = fract(uHead * 2.0 - a.w * 0.82);
    glow = 1.0 - smoothstep(0.1, 0.2, behind);
  }
}
`;

const vertexNormal = /* glsl */ `
vec3 posA; vec3 sizeA; float toneA; float glowA;
vec3 posB; vec3 sizeB; float toneB; float glowB;
place(uFrom, posA, sizeA, toneA, glowA);
place(uTo, posB, sizeB, toneB, glowB);
float m = clamp(uMix * 1.5 - aSeed * 0.5, 0.0, 1.0);
m = m * m * (3.0 - 2.0 * m);
float air = sin(m * 3.14159265);
vec3 blockPos = mix(posA, posB, m);
blockPos += air * vec3((aSeed - 0.5) * 1.6, 0.6 + aSeed * 2.4, (fract(aSeed * 7.3) - 0.5) * 3.0);
vec3 blockSize = mix(sizeA, sizeB, m);
float turn = air * (aSeed - 0.5) * 2.4;
mat3 spin = mat3(
  cos(turn), sin(turn), 0.0,
  -sin(turn), cos(turn), 0.0,
  0.0, 0.0, 1.0
);
vTone = mix(toneA, toneB, m);
vGlow = mix(glowA, glowB, m);
vec3 objectNormal = spin * normal;
`;

// Bevels keep the same width however far a block is stretched.
const vertexPosition = /* glsl */ `
float edge = min(0.04, min(blockSize.x, min(blockSize.y, blockSize.z)) * 0.3);
vec3 corner = sign(position) * (blockSize * 0.5 - edge) + normal * edge;
vLift = position.y + 0.5;
vec3 transformed = blockPos + spin * corner;
`;

export function Blocks({
  state,
  count,
  reach,
  still,
  palette,
}: {
  state: RefObject<StageState>;
  count: number;
  reach: number;
  still: boolean;
  palette: ScenePalette;
}) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);

  const { geometry, material, uniforms, texture } = useMemo(() => {
    const box = new RoundedBoxGeometry(1, 1, 1, 1, 0.1);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = box.index;
    geo.setAttribute("position", box.getAttribute("position"));
    geo.setAttribute("normal", box.getAttribute("normal"));
    const index = new Float32Array(count);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      index[i] = i;
      seed[i] = (Math.sin(i * 12.9898) * 43758.5453) % 1;
      if (seed[i] < 0) seed[i] += 1;
    }
    geo.setAttribute("aIndex", new THREE.InstancedBufferAttribute(index, 1));
    geo.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seed, 1));
    geo.instanceCount = count;

    const tex = buildFormationTexture(count);
    const u = {
      tBlocks: { value: tex },
      uRows: { value: rowsFor(count) },
      uFrom: { value: 0 },
      uTo: { value: 1 },
      uMix: { value: 0 },
      uHead: { value: 0.72 },
      uTrail: { value: still ? 1.2 : 2.6 },
      uReach: { value: reach },
      uTime: { value: 0 },
      uRipples: { value: Array.from({ length: RIPPLES }, () => new THREE.Vector4(0, 0, -10, 0)) },
      uLow: { value: new THREE.Color(palette.low) },
      uMid: { value: new THREE.Color(palette.mid) },
      uHigh: { value: new THREE.Color(palette.high) },
      uPulse: { value: new THREE.Color(palette.pulse) },
    };

    const mat = new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.12 });
    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, u);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\n${vertexHead}`)
        .replace("#include <beginnormal_vertex>", vertexNormal)
        .replace("#include <begin_vertex>", vertexPosition);
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
          uniform vec3 uLow; uniform vec3 uMid; uniform vec3 uHigh; uniform vec3 uPulse;
          varying float vTone; varying float vGlow; varying float vLift;`,
        )
        .replace(
          "#include <color_fragment>",
          `vec3 tint = mix(uLow, uMid, clamp(vTone, 0.0, 1.0));
          tint = mix(tint, uHigh, clamp(vTone - 1.0, 0.0, 1.0));
          float hot = clamp(vGlow, 0.0, 1.0);
          tint = mix(tint, uPulse, hot);
          diffuseColor.rgb = tint * mix(0.55, 1.0, clamp(vLift, 0.0, 1.0));`,
        )
        .replace(
          "#include <emissivemap_fragment>",
          `totalEmissiveRadiance += uPulse * hot * 0.75;`,
        );
    };
    return { geometry: geo, material: mat, uniforms: u, texture: tex };
  }, [count, palette, reach, still]);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = palette.ambient;
    invalidate();
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, invalidate, palette, scene]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      texture.dispose();
    },
    [geometry, material, texture],
  );

  // A click or tap on the field sends a ring out from that point.
  useEffect(() => {
    if (still) return;
    let next = 0;
    const ray = new THREE.Raycaster();
    const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    const send = (e: PointerEvent) => {
      if (state.current.to !== 0 && (state.current.from !== 0 || state.current.mix > 0.4)) return;
      if ((e.target as HTMLElement).closest("a, button")) return;
      const rect = gl.domElement.getBoundingClientRect();
      const point = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      ray.setFromCamera(point, camera);
      if (!ray.ray.intersectPlane(ground, hit)) return;
      uniforms.uRipples.value[next].set(hit.x, hit.z, uniforms.uTime.value, 0);
      next = (next + 1) % RIPPLES;
    };
    window.addEventListener("pointerdown", send);
    return () => window.removeEventListener("pointerdown", send);
  }, [camera, gl, state, still, uniforms]);

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05);
    if (state.current.playing && !still) {
      uniforms.uTime.value += step;
      uniforms.uHead.value = (uniforms.uHead.value + step * 0.13) % 1000;
    }
    uniforms.uFrom.value = state.current.from;
    uniforms.uTo.value = state.current.to;
    uniforms.uMix.value = state.current.mix;
  });

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}
