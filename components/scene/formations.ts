import { DataTexture, FloatType, NearestFilter, RGBAFormat } from "three";

// Every shape on the home page is made from the same set of blocks.
// A block is a position, a size, a tone (0 low, 1 mid, 2 high) and its place
// along the pulse (0 to 1, or -1 when the pulse skips it).
type Block = {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  tone: number;
  phase: number;
};

export const FORMATION_COUNT = 8;

// Older phones stop at 2048 pixels a side, so each formation wraps over a few rows.
export const TEXTURE_WIDTH = 1024;
export const rowsFor = (count: number) => Math.ceil(count / TEXTURE_WIDTH);

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

class Builder {
  blocks: Block[] = [];

  add(
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
    tone = 0,
    phase = -1,
  ) {
    this.blocks.push({ x, y, z, sx, sy, sz, tone, phase });
  }

  // Flat tiles lying on the ground.
  floor(cols: number, rows: number, step: number, rand: () => number, skip?: (x: number, z: number) => boolean) {
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const x = (c - (cols - 1) / 2) * step;
        const z = (r - (rows - 1) / 2) * step;
        if (skip?.(x, z)) continue;
        this.add(x, -0.15 + rand() * 0.06, z, step * 0.92, 0.3, step * 0.92, rand() * 0.18);
      }
    }
  }

  // Upright tiles facing the camera.
  wall(cols: number, rows: number, step: number, y0: number, z: number, tone: number, rand: () => number) {
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        this.add(
          (c - (cols - 1) / 2) * step,
          y0 + r * step,
          z + rand() * 0.04,
          step * 0.94,
          step * 0.94,
          0.24,
          tone + rand() * 0.1,
        );
      }
    }
  }
}

function field(count: number) {
  const b = new Builder();
  const rand = seeded(11);
  const cols = Math.round(Math.sqrt(count * 2.5));
  const rows = Math.floor(count / cols);
  const step = 44 / cols;
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x = (c - (cols - 1) / 2) * step;
      const z = (r - (rows - 1) / 2) * step;
      const tone = rand() > 0.985 ? 0.9 : rand() * 0.2;
      b.add(x, -2 + rand() * 0.12, z, step * 0.9, 4, step * 0.9, tone, c / cols);
    }
  }
  return b.blocks;
}

// A solid made of smaller solids, pulled apart so each module can be seen.
function software() {
  const b = new Builder();
  const rand = seeded(17);
  const gap = 3.1;
  for (let mx = -1; mx <= 1; mx++) {
    for (let my = -1; my <= 1; my++) {
      for (let mz = -1; mz <= 1; mz++) {
        const lifted = mx === 1 && my === 1 && mz === 1;
        const cx = mx * gap + (lifted ? 1.3 : 0);
        const cy = 5 + my * gap + (lifted ? 1.3 : 0);
        const cz = mz * gap + (lifted ? 1.3 : 0);
        const odd = Math.abs(mx + my + mz) % 2 === 1;
        const tone = lifted ? 2 : odd ? 1 : 0.42;
        const phase = 0.1 + (my + 1) * 0.28 + (mx + 1) * 0.06 + (mz + 1) * 0.05;
        for (let i = -1; i <= 1; i++) {
          for (let k = -1; k <= 1; k++) {
            for (let n = -1; n <= 1; n++) {
              b.add(cx + i * 0.74, cy + k * 0.74, cz + n * 0.74, 0.69, 0.69, 0.69, tone + rand() * 0.14, odd && !lifted ? phase : -1);
            }
          }
        }
        if (mx < 1) b.add(mx * gap + gap / 2, 5 + my * gap, mz * gap, 0.9, 0.24, 0.24, 1.9);
        if (my < 1) b.add(mx * gap, 5 + my * gap + gap / 2, mz * gap, 0.24, 0.9, 0.24, 1.9);
      }
    }
  }
  b.floor(26, 26, 0.52, rand);
  return b.blocks;
}

function pipeline() {
  const b = new Builder();
  const rand = seeded(23);
  const stations = [
    { x: -8, z: 0, phase: 0 },
    { x: -3, z: 0, phase: 0.28 },
    { x: 2.4, z: -3.6, phase: 0.6 },
    { x: 2.4, z: 3.6, phase: 0.6 },
    { x: 8, z: 0, phase: 1 },
  ];
  const links: [number, number][] = [
    [0, 1],
    [1, 2],
    [1, 3],
    [2, 4],
    [3, 4],
  ];

  for (const [from, to] of links) {
    const a = stations[from];
    const z = stations[to];
    const steps = 30;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const bend = t * t * (3 - 2 * t);
      const px = a.x + (z.x - a.x) * t;
      const pz = a.z + (z.z - a.z) * bend;
      const phase = a.phase + (z.phase - a.phase) * t;
      b.add(px, 0.22, pz, 0.15, 0.2, 1.0, 0.75, phase);
      if (i % 6 === 3) b.add(px, 0.62, pz, 0.52, 0.52, 0.52, 2, phase);
    }
  }

  stations.forEach((s, n) => {
    for (let i = -2; i <= 2; i++) {
      for (let k = -2; k <= 2; k++) {
        const edge = Math.max(Math.abs(i), Math.abs(k)) === 2;
        const corner = Math.abs(i) === 2 && Math.abs(k) === 2;
        const h = edge ? (corner ? 2.1 : 0.9) : 0.5;
        b.add(s.x + i * 0.52, h / 2, s.z + k * 0.52, 0.48, h, 0.48, edge ? 1 : 0.35, s.phase);
      }
    }
    for (let i = 0; i < 2 + (n % 3); i++) {
      b.add(s.x, 1.05 + i * 0.78, s.z, 1.1 - i * 0.22, 0.66, 1.1 - i * 0.22, 2, s.phase);
    }
  });

  b.floor(40, 22, 0.52, rand);
  return b.blocks;
}

function dashboard() {
  const b = new Builder();
  const rand = seeded(37);
  b.wall(40, 24, 0.42, 0.2, -0.3, 0.02, rand);

  // Bars on the left, a trend line over them that carries the pulse.
  const bars = [2.2, 2.9, 2.5, 3.6, 3.2, 4.3, 4.0, 5.1, 4.7, 5.9];
  bars.forEach((h, i) => {
    const x = -7.2 + i * 0.94;
    const parts = Math.round(h / 0.42);
    for (let p = 0; p < parts; p++) {
      b.add(x, 0.6 + p * 0.42, 0.35, 0.64, 0.38, 1.0, p === parts - 1 ? 1.7 : 1);
    }
  });
  const points = 90;
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    const at = t * (bars.length - 1);
    const lo = Math.floor(at);
    const hi = Math.min(lo + 1, bars.length - 1);
    const h = bars[lo] + (bars[hi] - bars[lo]) * (at - lo);
    b.add(-7.2 + at * 0.94, h + 1.25, 1.15, 0.13, 0.2, 0.2, 2, t);
  }

  // Ring chart.
  const ring = 56;
  for (let i = 0; i < ring; i++) {
    const a = (i / ring) * Math.PI * 2;
    const filled = i / ring < 0.68;
    for (let k = 0; k < 2; k++) {
      const r = 1.55 + k * 0.34;
      b.add(5.1 + Math.sin(a) * r, 6.6 + Math.cos(a) * r, 0.3, 0.24, 0.3, filled ? 0.9 : 0.35, filled ? 1.6 : 0.4);
    }
  }

  // Rows of figures under the ring.
  for (let r = 0; r < 5; r++) {
    b.add(3.75, 3.4 - r * 0.64, 0.2, 1.3, 0.3, 0.4, 0.6);
    b.add(5.9 - r * 0.16, 3.4 - r * 0.64, 0.25, 2.2 - r * 0.32, 0.3, 0.6, 1.25);
  }

  // Headline figures.
  for (let i = 0; i < 3; i++) {
    b.add(-6.2 + i * 3.1, 9.2, 0.2, 2.7, 1.0, 0.5, i === 1 ? 1.1 : 0.55);
    b.add(-6.7 + i * 3.1, 9.3, 0.55, 1.1, 0.34, 0.3, 2);
  }
  return b.blocks;
}

function erp() {
  const b = new Builder();
  const rand = seeded(53);
  const modules = [
    { x: -5.6, z: -3.6, h: 4, tone: 0.8 },
    { x: 0, z: -5.2, h: 6, tone: 1.1 },
    { x: 5.6, z: -3.6, h: 3, tone: 0.8 },
    { x: -5.6, z: 3.6, h: 3, tone: 1.1 },
    { x: 0, z: 5.2, h: 2, tone: 0.8 },
    { x: 5.6, z: 3.6, h: 5, tone: 1.1 },
  ];

  for (const m of modules) {
    const steps = 22;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      b.add(m.x * t, 0.2, m.z * t, 0.34, 0.24, 0.34, 1.8, 0.1 + t * 0.75);
    }
    for (let y = 0; y < m.h; y++) {
      for (let i = 0; i < 4; i++) {
        for (let k = 0; k < 4; k++) {
          const top = y === m.h - 1;
          if (top && rand() > 0.62) continue;
          b.add(
            m.x + (i - 1.5) * 0.66,
            0.33 + y * 0.66,
            m.z + (k - 1.5) * 0.66,
            0.61,
            0.61,
            0.61,
            top ? m.tone + 0.5 : m.tone - 0.3 + rand() * 0.15,
            0.86 + (y / m.h) * 0.14,
          );
        }
      }
    }
  }

  for (let y = 0; y < 9; y++) {
    for (let i = 0; i < 3; i++) {
      for (let k = 0; k < 3; k++) {
        b.add((i - 1) * 0.66, 0.33 + y * 0.66, (k - 1) * 0.66, 0.6, 0.6, 0.6, 2 - (y % 3) * 0.22, 0.1 - y * 0.01);
      }
    }
  }

  b.floor(32, 30, 0.52, rand);
  return b.blocks;
}

function website() {
  const b = new Builder();
  const rand = seeded(71);
  b.wall(38, 24, 0.42, 0.2, -0.6, 0.02, rand);

  // Top bar.
  for (let i = 0; i < 38; i++) b.add((i - 18.5) * 0.42, 10.4, -0.4, 0.4, 0.62, 0.5, 0.5);
  for (let i = 0; i < 3; i++) b.add(-7.3 + i * 0.5, 10.4, 0, 0.28, 0.28, 0.28, 2);
  for (let i = 0; i < 16; i++) b.add(-3 + i * 0.4, 10.4, 0, 0.42, 0.3, 0.24, 0.95);

  // Headline and copy, floating in front of the page.
  const lines = [
    { y: 8.6, w: 6.4, h: 0.7, t: 2 },
    { y: 7.7, w: 4.8, h: 0.7, t: 2 },
    { y: 6.75, w: 5.6, h: 0.24, t: 1 },
    { y: 6.3, w: 4.4, h: 0.24, t: 1 },
  ];
  for (const l of lines) {
    const parts = Math.round(l.w / 0.4);
    for (let i = 0; i < parts; i++) b.add(-7.2 + i * 0.4, l.y, 1.1, 0.41, l.h, 0.3, l.t);
  }
  for (let i = 0; i < 6; i++) b.add(-7.15 + i * 0.36, 5.3, 1.5, 0.37, 0.72, 0.5, 1.2, i / 40);

  // Hero picture: a landscape in relief.
  for (let c = 0; c < 18; c++) {
    for (let r = 0; r < 12; r++) {
      const ridge = 4 + Math.sin(c * 0.55) * 2 + Math.sin(c * 0.23 + 2) * 2.4;
      const land = r < ridge;
      b.add(
        0.6 + c * 0.4,
        4.75 + r * 0.38,
        land ? 0.9 : 0.3,
        0.37,
        0.35,
        land ? 1.6 - r * 0.1 : 0.4,
        land ? 1.5 - r * 0.12 : 0.45,
        r === Math.floor(ridge) ? 0.15 + c / 22 : -1,
      );
    }
  }

  // Three cards.
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < 11; i++) {
      for (let r = 0; r < 6; r++) {
        b.add(-7.1 + k * 5.05 + i * 0.4, 1 + r * 0.44, 0.5 + k * 0.25, 0.38, 0.42, 0.45, r > 2 ? 0.95 - k * 0.15 : 0.5);
      }
    }
    b.add(-6 + k * 5.05, 1.6, 0.95 + k * 0.25, 2, 0.24, 0.24, 2);
  }
  return b.blocks;
}

function phone() {
  const b = new Builder();
  const rand = seeded(97);
  const w = 5.8;
  const h = 11.6;
  const r = 0.95;
  const cy = 5.9;

  // Frame: walk the rounded outline so the pulse can run round it.
  const straightX = w - 2 * r;
  const straightY = h - 2 * r;
  const arc = (Math.PI / 2) * r;
  const total = 2 * (straightX + straightY) + 4 * arc;
  const count = 210;
  for (let i = 0; i < count; i++) {
    let d = (i / count) * total;
    let x = 0;
    let y = 0;
    const legs: [number, () => void][] = [
      [straightX, () => { x = -straightX / 2 + d; y = h / 2; }],
      [arc, () => { const a = d / r; x = straightX / 2 + Math.sin(a) * r; y = straightY / 2 + Math.cos(a) * r; }],
      [straightY, () => { x = w / 2; y = straightY / 2 - d; }],
      [arc, () => { const a = d / r; x = straightX / 2 + Math.cos(a) * r; y = -straightY / 2 - Math.sin(a) * r; }],
      [straightX, () => { x = straightX / 2 - d; y = -h / 2; }],
      [arc, () => { const a = d / r; x = -straightX / 2 - Math.sin(a) * r; y = -straightY / 2 - Math.cos(a) * r; }],
      [straightY, () => { x = -w / 2; y = -straightY / 2 + d; }],
      [arc, () => { const a = d / r; x = -straightX / 2 - Math.cos(a) * r; y = straightY / 2 + Math.sin(a) * r; }],
    ];
    for (const [len, place] of legs) {
      if (d <= len) {
        place();
        break;
      }
      d -= len;
    }
    b.add(x, cy + y, 0, 0.26, 0.26, 1.1, 1.2, i / count);
  }

  const cols = 14;
  const rows = 29;
  for (let c = 0; c < cols; c++) {
    for (let k = 0; k < rows; k++) {
      b.add((c - (cols - 1) / 2) * 0.385, cy + (k - (rows - 1) / 2) * 0.385, -0.1, 0.37, 0.37, 0.4, 0.05 + rand() * 0.1);
    }
  }

  // Screen: title, chart, list, button.
  for (let i = 0; i < 5; i++) b.add(-2 + i * 0.42, cy + 4.5, 0.5, 0.43, 0.42, 0.3, 2);
  b.add(2, cy + 4.5, 0.5, 0.6, 0.6, 0.4, 1);
  const chart = [1.1, 1.6, 1.3, 2.1, 1.8, 2.6, 2.3, 3.0];
  chart.forEach((v, i) => {
    const parts = Math.round(v / 0.3);
    for (let p = 0; p < parts; p++) {
      b.add(-2.1 + i * 0.6, cy + 0.7 + p * 0.3, 0.55, 0.42, 0.28, 0.7, p === parts - 1 ? 1.9 : 1);
    }
  });
  for (let k = 0; k < 4; k++) {
    const y = cy - 0.35 - k * 0.98;
    for (let i = 0; i < 12; i++) b.add(-2.15 + i * 0.39, y, 0.4 + k * 0.12, 0.4, 0.78, 0.3, 0.45);
    b.add(-2, y, 0.75 + k * 0.12, 0.46, 0.46, 0.3, 1.2);
    b.add(-0.4, y + 0.12, 0.7 + k * 0.12, 1.9, 0.17, 0.2, 2);
    b.add(-0.75, y - 0.16, 0.7 + k * 0.12, 1.2, 0.13, 0.2, 1);
  }
  for (let i = 0; i < 11; i++) b.add(-1.95 + i * 0.39, cy - 4.75, 0.9, 0.4, 0.74, 0.5, 1.3);
  return b.blocks;
}

// Two speech bubbles, the front one carrying a voice wave.
function agent() {
  const b = new Builder();
  const rand = seeded(131);
  const bubble = (cx: number, cy: number, cz: number, cols: number, rows: number, tone: number, side: number) => {
    const step = 0.42;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const fromX = Math.min(c, cols - 1 - c);
        const fromY = Math.min(r, rows - 1 - r);
        if (fromX + fromY < 3) continue;
        b.add(cx + (c - (cols - 1) / 2) * step, cy + (r - (rows - 1) / 2) * step, cz + rand() * 0.05, 0.4, 0.4, 0.7, tone + rand() * 0.1);
      }
    }
    for (let t = 0; t < 5; t++) {
      for (let i = 0; i < 5 - t; i++) {
        b.add(cx + side * ((cols / 2 - 5) * step + i * step), cy - (rows / 2 + 0.5 + t) * step, cz, 0.4, 0.4, 0.7, tone + rand() * 0.1);
      }
    }
  };

  bubble(2.6, 3.1, -2.2, 26, 11, 0.3, 1);
  bubble(-1.4, 7.4, 0, 34, 15, 0.95, -1);

  const bars = 36;
  for (let i = 0; i < bars; i++) {
    const t = i / (bars - 1);
    const loud = 0.35 + Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.31 + 0.6)) * 3.2 * Math.sin(Math.PI * t) + 0.2;
    b.add(-7.1 + i * 0.33, 7.4, 0.75, 0.2, loud, 0.5, 2, t);
  }
  for (let r = 0; r < 3; r++) {
    const parts = [16, 13, 8][r];
    for (let i = 0; i < parts; i++) b.add(-1.4 + i * 0.42, 4 - r * 0.8, -1.6, 0.43, 0.3, 0.3, 1.8);
  }
  return b.blocks;
}

// Packs every formation into one texture so the graphics card does the morphing.
export function buildFormationTexture(count: number) {
  const shapes = [field(count), software(), pipeline(), dashboard(), erp(), website(), phone(), agent()];
  const block = rowsFor(count) * TEXTURE_WIDTH;
  const data = new Float32Array(block * FORMATION_COUNT * 2 * 4);
  const rand = seeded(5);

  shapes.forEach((shape, f) => {
    const kept = shape.length > count ? thin(shape, count) : shape.slice();
    const visible = kept.length;
    // Blocks with nothing to do hide inside a neighbour until they are needed.
    while (kept.length < count) {
      const host = kept[Math.floor(rand() * visible)];
      kept.push({ ...host, sx: 0, sy: 0, sz: 0 });
    }
    // Left to right order keeps the morph flowing instead of scattering.
    kept.sort((p, q) => p.x - q.x || p.y - q.y);
    kept.forEach((k, i) => {
      const at = (f * 2 * block + i) * 4;
      data.set([k.x, k.y, k.z, k.phase], at);
      data.set([k.sx, k.sy, k.sz, k.tone], at + block * 4);
    });
  });

  const texture = new DataTexture(data, TEXTURE_WIDTH, rowsFor(count) * FORMATION_COUNT * 2, RGBAFormat, FloatType);
  texture.minFilter = NearestFilter;
  texture.magFilter = NearestFilter;
  texture.needsUpdate = true;
  return texture;
}

// Drops background tiles first, never the parts that draw the shape.
function thin(shape: Block[], count: number) {
  const rand = seeded(3);
  const main = shape.filter((k) => k.tone >= 0.3);
  const back = shape
    .filter((k) => k.tone < 0.3)
    .map((k) => ({ k, r: rand() }))
    .sort((p, q) => p.r - q.r)
    .map((p) => p.k);
  return [...main, ...back].slice(0, count);
}
