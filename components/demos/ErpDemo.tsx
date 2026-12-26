"use client";

import { useState } from "react";

const start = [
  { id: "PO-1", item: "Steel brackets", qty: 200, cost: 600, state: "Requested" },
  { id: "PO-2", item: "Packing boxes", qty: 500, cost: 250, state: "Requested" },
  { id: "PO-3", item: "LED panels", qty: 40, cost: 1200, state: "Requested" },
];
const opening: Record<string, number> = { "Steel brackets": 60, "Packing boxes": 120, "LED panels": 8 };
const budget = 3000;

export function ErpDemo() {
  const [rows, setRows] = useState(start);
  const [log, setLog] = useState<string[]>([]);
  const move = (id: string, state: string, note: string) => {
    setRows((all) => all.map((r) => (r.id === id ? { ...r, state } : r)));
    setLog((all) => [note, ...all]);
  };
  const committed = rows.filter((r) => r.state !== "Requested").reduce((n, r) => n + r.cost, 0);
  const owed = rows.filter((r) => r.state === "Received").reduce((n, r) => n + r.cost, 0);

  return (
    <div className="demo">
      <div className="erp">
        <div>
          <h3>Purchasing</h3>
          <ul className="erp-rows">
            {rows.map((r) => (
              <li key={r.id}>
                <span>
                  <strong>
                    {r.item}, {r.qty}
                  </strong>
                  <span>
                    {r.id}, costs {r.cost}
                  </span>
                </span>
                {r.state === "Requested" ? (
                  <button type="button" className="btn btn-small" aria-label={`Approve ${r.id}`} onClick={() => move(r.id, "Ordered", `${r.id} approved, ${r.cost} set aside from budget`)}>
                    Approve
                  </button>
                ) : r.state === "Ordered" ? (
                  <button type="button" className="btn btn-small" aria-label={`Receive ${r.id}`} onClick={() => move(r.id, "Received", `${r.id} received, stock raised by ${r.qty}, bill of ${r.cost} booked`)}>
                    Receive goods
                  </button>
                ) : (
                  <span>Complete</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Stock</h3>
          <dl className="erp-figures">
            {rows.map((r) => (
              <div key={r.id}>
                <dt>{r.item}</dt>
                <dd>{opening[r.item] + (r.state === "Received" ? r.qty : 0)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h3>Accounts</h3>
          <dl className="erp-figures">
            <div>
              <dt>Budget left</dt>
              <dd>{budget - committed}</dd>
            </div>
            <div>
              <dt>Owed to suppliers</dt>
              <dd>{owed}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="demo-status" role="status">
        <span>{log[0] ?? "Nothing has changed yet. Approve an order to begin."}</span>
        {log.length > 0 && (
          <button
            type="button"
            className="motion-toggle"
            onClick={() => {
              setRows(start);
              setLog([]);
            }}
          >
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
