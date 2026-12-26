"use client";

import { useState } from "react";

const layers = [
  { id: "layout", name: "Layout", note: "Picture and words sit side by side, so the page can be read at a glance." },
  { id: "type", name: "Type", note: "Size and weight show what to read first." },
  { id: "color", name: "Colour", note: "One strong colour points to the next step." },
  { id: "touch", name: "Interaction", note: "Visitors can try the choices instead of reading about them." },
];
const finishes = ["Red", "Graphite", "Bone"];

export function WebDemo() {
  const [on, setOn] = useState<string[]>([]);
  const [finish, setFinish] = useState(0);
  const [lit, setLit] = useState(true);
  const has = (id: string) => on.includes(id);
  const last = layers.find((l) => l.id === on[on.length - 1]);
  const touch = has("touch");

  return (
    <div className="demo">
      <div className="demo-bar">
        <div className="segments" role="group" aria-label="Layers">
          {layers.map((l) => (
            <button
              key={l.id}
              type="button"
              aria-pressed={has(l.id)}
              onClick={() => setOn((all) => (all.includes(l.id) ? all.filter((x) => x !== l.id) : [...all, l.id]))}
            >
              {l.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-small"
          onClick={() => setOn(on.length === layers.length ? [] : layers.map((l) => l.id))}
        >
          {on.length === layers.length ? "Start again" : "Add all layers"}
        </button>
      </div>
      <div className="sample" data-layers={on.join(" ")}>
        <div className="sample-art" data-finish={touch ? finish : 0} data-lit={!touch || lit} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="sample-copy">
          <strong className="sample-title">Block lamp</strong>
          <p>A desk lamp made from four solid pieces. It has no screws and no glue, and it packs flat.</p>
          {touch ? (
            <div className="segments" role="group" aria-label="Lamp finish">
              {finishes.map((f, i) => (
                <button key={f} type="button" aria-pressed={finish === i} onClick={() => setFinish(i)}>
                  {f}
                </button>
              ))}
            </div>
          ) : (
            <p>Finishes: red, graphite, bone.</p>
          )}
          {touch ? (
            <button type="button" className="sample-action" onClick={() => setLit(!lit)}>
              {lit ? "Turn it off" : "Turn it on"}
            </button>
          ) : (
            <span className="sample-action">See it lit</span>
          )}
        </div>
      </div>
      <div className="demo-status" role="status">
        {last ? last.note : "Only the content so far. Add a layer to begin."}
      </div>
    </div>
  );
}
