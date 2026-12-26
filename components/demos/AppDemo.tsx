"use client";

import { useState } from "react";

const jobs = [
  { id: 1, time: "09:00", name: "Fit new boiler", place: "Example House" },
  { id: 2, time: "11:30", name: "Yearly safety check", place: "Example School" },
  { id: 3, time: "14:00", name: "Repair a leak", place: "Example Cafe" },
  { id: 4, time: "16:15", name: "Replace thermostat", place: "Example Office" },
];

export function AppDemo() {
  const [online, setOnline] = useState(true);
  const [done, setDone] = useState<number[]>([]);
  const [sent, setSent] = useState<number[]>([]);
  const waiting = done.filter((id) => !sent.includes(id));

  const finish = (id: number) => {
    setDone((all) => [...all, id]);
    if (online) setSent((all) => [...all, id]);
  };
  const connect = (next: boolean) => {
    setOnline(next);
    if (next) setSent(done);
  };

  let phone = "All work sent to the office";
  if (!online) phone = waiting.length ? `${waiting.length} saved on this phone` : "Offline, work is saved here";
  else if (!done.length) phone = "Connected";

  return (
    <div className="demo">
      <div className="demo-bar">
        <div className="segments" role="group" aria-label="Phone signal">
          <button type="button" aria-pressed={online} onClick={() => connect(true)}>
            Signal
          </button>
          <button type="button" aria-pressed={!online} onClick={() => connect(false)}>
            No signal
          </button>
        </div>
        {done.length > 0 && (
          <button
            type="button"
            className="motion-toggle"
            onClick={() => {
              setDone([]);
              setSent([]);
              setOnline(true);
            }}
          >
            Reset
          </button>
        )}
      </div>
      <div className="field-app">
        <div className="handset">
          <h3>Today</h3>
          <p className="handset-state" data-off={!online} role="status">
            {phone}
          </p>
          <ul>
            {jobs.map((j) => (
              <li key={j.id} data-done={done.includes(j.id)}>
                <span>
                  <strong>{j.name}</strong>
                  <span>
                    {j.time}, {j.place}
                  </span>
                </span>
                {done.includes(j.id) ? (
                  <span>{sent.includes(j.id) ? "Done" : "Saved"}</span>
                ) : (
                  <button type="button" aria-label={`Finish: ${j.name}`} onClick={() => finish(j.id)}>
                    Finish
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="office">
          <h3>What the office sees</h3>
          <p className="office-count">
            {sent.length} of {jobs.length} jobs finished
          </p>
          <ul className="erp-rows">
            {jobs.map((j) => (
              <li key={j.id}>
                <span>
                  <strong>{j.place}</strong>
                  <span>{j.name}</span>
                </span>
                <span>{sent.includes(j.id) ? "Finished, customer told" : "Planned"}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
