"use client";

import { useEffect, useState } from "react";

const orders = [
  { id: "A-101", who: "Example Cafe", total: 240, items: "12 boxes of cups" },
  { id: "A-102", who: "Example Hotel", total: 4800, items: "40 desk lamps" },
];
const limit = 2000;
const steps = ["Order received", "Stock checked", "Approval", "Invoice sent", "Customer told"];

export function PipelineDemo() {
  const [pick, setPick] = useState(0);
  // -1 is waiting to start, steps.length is finished.
  const [at, setAt] = useState(-1);
  const [approved, setApproved] = useState(false);
  const order = orders[pick];
  const needsPerson = order.total > limit;
  const waiting = at === 2 && needsPerson && !approved;
  const running = at >= 0 && at < steps.length && !waiting;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setAt((n) => n + 1), 850);
    return () => clearTimeout(timer);
  }, [at, running]);

  const notes = [
    `${order.items} for ${order.who}`,
    "Enough on the shelf, items reserved",
    needsPerson ? (approved ? "Approved by you" : `Over the ${limit} limit`) : `Under the ${limit} limit, passed`,
    `Invoice for ${order.total} created and sent`,
    "Confirmation with delivery date sent",
  ];

  const choose = (n: number) => {
    setPick(n);
    setAt(-1);
    setApproved(false);
  };

  return (
    <div className="demo">
      <div className="demo-bar">
        <div className="segments" role="group" aria-label="Order">
          {orders.map((o, i) => (
            <button key={o.id} type="button" aria-pressed={pick === i} onClick={() => choose(i)}>
              {o.who}, {o.total}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-small"
          disabled={running || waiting}
          onClick={() => {
            setApproved(false);
            setAt(0);
          }}
        >
          {at >= steps.length ? "Run again" : "Run the order"}
        </button>
      </div>
      <ol className="flow">
        {steps.map((s, i) => (
          <li key={s} data-state={at > i ? "done" : at === i ? (waiting ? "wait" : "now") : "idle"}>
            <h3>{s}</h3>
            <p>{at >= i ? notes[i] : "Waiting"}</p>
          </li>
        ))}
      </ol>
      <div className="demo-status" role="status">
        {waiting ? (
          <>
            <span>This order needs a person.</span>
            <button type="button" className="btn btn-small" onClick={() => { setApproved(true); setAt(3); }}>
              Approve it
            </button>
            <button type="button" className="motion-toggle" onClick={() => setAt(-1)}>
              Decline
            </button>
          </>
        ) : at >= steps.length ? (
          "Finished. Five steps, no retyping."
        ) : running ? (
          `Working on: ${steps[at].toLowerCase()}`
        ) : (
          "Ready to run."
        )}
      </div>
    </div>
  );
}
