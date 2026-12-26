"use client";

import { useState } from "react";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];
const regions = {
  North: { orders: [120, 135, 128, 150, 162, 158, 176, 190], value: 80, cost: 0.62 },
  South: { orders: [90, 84, 98, 110, 104, 122, 130, 126], value: 95, cost: 0.7 },
  Online: { orders: [60, 78, 96, 118, 142, 170, 205, 240], value: 55, cost: 0.55 },
};
type Region = keyof typeof regions;
const measures = ["Sales", "Orders", "Margin"] as const;
type Measure = (typeof measures)[number];

function series(region: Region | "All", measure: Measure) {
  const list = region === "All" ? Object.values(regions) : [regions[region]];
  return months.map((_, m) =>
    list.reduce((sum, r) => {
      const orders = r.orders[m];
      const sales = orders * r.value;
      return sum + (measure === "Orders" ? orders : measure === "Sales" ? sales : sales * (1 - r.cost));
    }, 0),
  );
}

const show = (n: number) => Math.round(n).toLocaleString("en-US");

export function DashboardDemo() {
  const [region, setRegion] = useState<Region | "All">("All");
  const [measure, setMeasure] = useState<Measure>("Sales");
  const data = series(region, measure);
  const top = Math.max(...data);
  const last = data[data.length - 1];
  const change = ((last - data[data.length - 2]) / data[data.length - 2]) * 100;
  const split = (Object.keys(regions) as Region[]).map((r) => ({ r, v: series(r, measure).reduce((a, b) => a + b, 0) }));
  const splitTop = Math.max(...split.map((s) => s.v));

  return (
    <div className="demo">
      <div className="demo-bar">
        <div className="segments" role="group" aria-label="Region">
          {(["All", "North", "South", "Online"] as const).map((r) => (
            <button key={r} type="button" aria-pressed={region === r} onClick={() => setRegion(r)}>
              {r}
            </button>
          ))}
        </div>
        <div className="segments" role="group" aria-label="Measure">
          {measures.map((m) => (
            <button key={m} type="button" aria-pressed={measure === m} onClick={() => setMeasure(m)}>
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className="dash">
        <div className="dash-figures" aria-live="polite">
          <div>
            <span>{measure} in August</span>
            <strong>{show(last)}</strong>
          </div>
          <div>
            <span>Change on July</span>
            <strong>{`${change >= 0 ? "+" : ""}${change.toFixed(1)}%`}</strong>
          </div>
          <div>
            <span>Eight month total</span>
            <strong>{show(data.reduce((a, b) => a + b, 0))}</strong>
          </div>
        </div>
        <ul className="columns" aria-label={`${measure} by month`}>
          {data.map((v, i) => (
            <li key={months[i]}>
              <span className="column-value">{show(v)}</span>
              <span className="column-track">
                <span className="column-bar" data-last={i === data.length - 1} style={{ transform: `scaleY(${v / top})` }} />
              </span>
              <span>{months[i]}</span>
            </li>
          ))}
        </ul>
        <ul className="shares" aria-label={`${measure} by region`}>
          {split.map((s) => (
            <li key={s.r} data-dim={region !== "All" && region !== s.r}>
              <span>{s.r}</span>
              <span className="share-track">
                <span className="share-bar" style={{ transform: `scaleX(${s.v / splitTop})` }} />
              </span>
              <span>{show(s.v)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
