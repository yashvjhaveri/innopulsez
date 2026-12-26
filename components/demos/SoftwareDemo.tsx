"use client";

import { useState } from "react";

const modules = [
  { id: "customers", name: "Customers", x: 50, y: 12 },
  { id: "quotes", name: "Quotes", x: 84, y: 31 },
  { id: "bookings", name: "Bookings", x: 84, y: 69 },
  { id: "stock", name: "Stock", x: 50, y: 88 },
  { id: "invoices", name: "Invoices", x: 16, y: 69 },
  { id: "reports", name: "Reports", x: 16, y: 31 },
];

const links = [
  { from: "customers", to: "quotes", text: "Quotes fill in the customer's details and prices for you." },
  { from: "quotes", to: "bookings", text: "An accepted quote becomes a booking in one step." },
  { from: "customers", to: "bookings", text: "Every customer record shows past and coming bookings." },
  { from: "bookings", to: "stock", text: "A booking reserves the items it needs." },
  { from: "bookings", to: "invoices", text: "A finished booking creates its own invoice." },
  { from: "quotes", to: "stock", text: "Quotes warn you when an item is running low." },
  { from: "customers", to: "invoices", text: "Unpaid invoices show on the customer's record." },
  { from: "invoices", to: "reports", text: "Income reports are always up to date." },
  { from: "stock", to: "reports", text: "Reports show what sells and what sits on the shelf." },
];

const place = (id: string) => modules.find((m) => m.id === id)!;

export function SoftwareDemo() {
  const [on, setOn] = useState(["customers", "quotes"]);
  const live = links.filter((l) => on.includes(l.from) && on.includes(l.to));

  return (
    <div className="demo system">
      <div>
        <svg className="system-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {links.map((l) => {
            const a = place(l.from);
            const b = place(l.to);
            return (
              <line
                key={l.from + l.to}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                data-on={live.includes(l)}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        <div role="group" aria-label="Modules">
          {modules.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={on.includes(m.id)}
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              onClick={() => setOn((all) => (all.includes(m.id) ? all.filter((x) => x !== m.id) : [...all, m.id]))}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>
      <div className="system-notes">
        <h3 role="status">
          {on.length} {on.length === 1 ? "module" : "modules"}, {live.length} {live.length === 1 ? "connection" : "connections"}
        </h3>
        {live.length > 0 ? (
          <ul className="ticks">
            {live.map((l) => (
              <li key={l.from + l.to}>{l.text}</li>
            ))}
          </ul>
        ) : (
          <p>Turn on two modules that work together, such as Bookings and Invoices.</p>
        )}
      </div>
    </div>
  );
}
