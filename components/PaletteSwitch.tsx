"use client";

import { useState } from "react";

const palettes = [
  { id: "black", name: "Black" },
  { id: "forest", name: "Forest" },
  { id: "studio", name: "Studio" },
];

// Only here while the colours are being chosen. Remove once one is picked.
export function PaletteSwitch() {
  const [current, setCurrent] = useState("black");
  return (
    <div className="palette-switch" role="group" aria-label="Colour scheme">
      {palettes.map((p) => (
        <button
          key={p.id}
          type="button"
          data-swatch={p.id}
          aria-pressed={current === p.id}
          onClick={() => {
            document.documentElement.dataset.palette = p.id;
            setCurrent(p.id);
          }}
        >
          {p.name}
        </button>
      ))}
    </div>
  );
}
