"use client";

import { useEffect, useRef, useState } from "react";

const questions = [
  { ask: "Are you open on Sunday?", answer: "Yes, from 10:00 to 16:00. The workshop is closed, but the shop is open.", source: "Opening hours page" },
  { ask: "Where is order 1042?", answer: "Order 1042 left our warehouse this morning and should arrive tomorrow before noon.", source: "Order system" },
  { ask: "¿Puedo cambiar mi cita?", lang: "es", answer: "Claro. Tengo libre el martes a las 9:30 o el miércoles a las 15:00. ¿Cuál prefiere?", source: "Booking calendar" },
  { ask: "I was charged twice and I am upset.", answer: "I am sorry about that. Payments need a person, so I am passing you to the accounts team with this conversation. You will not have to explain it again.", source: "", handover: true },
];

type Line = { from: "customer" | "agent"; text: string; lang?: string; source?: string; handover?: boolean };

const opening: Line[] = [{ from: "agent", text: "Hello, I am the AI assistant for Example Store. Ask me a question, or ask for a person at any time." }];

export function AgentDemo() {
  const [lines, setLines] = useState(opening);
  const [asked, setAsked] = useState<number[]>([]);
  const [pending, setPending] = useState<number | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const passed = lines.some((l) => l.handover);

  useEffect(() => {
    if (pending === null) return;
    const q = questions[pending];
    const timer = setTimeout(() => {
      setLines((all) => [...all, { from: "agent", text: q.answer, lang: q.lang, source: q.source, handover: q.handover }]);
      setPending(null);
    }, 900);
    return () => clearTimeout(timer);
  }, [pending]);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines, pending]);

  const ask = (i: number) => {
    setAsked((all) => [...all, i]);
    setLines((all) => [...all, { from: "customer", text: questions[i].ask, lang: questions[i].lang }]);
    setPending(i);
  };

  return (
    <div className="demo agent">
      <div ref={log} className="chat" role="log" aria-label="Example conversation" tabIndex={0} data-lenis-prevent>
        {lines.map((l, i) => (
          <div key={i} className="chat-line" data-from={l.from} lang={l.lang}>
            <p>{l.text}</p>
            {l.source && <span lang="en">Source: {l.source}</span>}
            {l.handover && <span>Passed to a person</span>}
          </div>
        ))}
        {pending !== null && (
          <div className="chat-line" data-from="agent">
            <p>Looking that up…</p>
          </div>
        )}
      </div>
      <div className="agent-side">
        <h3>{passed ? "A person takes it from here" : "Ask as a customer"}</h3>
        {passed ? (
          <p>The agent stopped at the limit it was given. Your team receives the full conversation and carries on.</p>
        ) : (
          <div className="asks">
            {questions.map((q, i) => (
              <button key={q.ask} type="button" lang={q.lang} disabled={asked.includes(i) || pending !== null} onClick={() => ask(i)}>
                {q.ask}
              </button>
            ))}
          </div>
        )}
        {asked.length > 0 && (
          <button
            type="button"
            className="motion-toggle"
            onClick={() => {
              setLines(opening);
              setAsked([]);
              setPending(null);
            }}
          >
            Start again
          </button>
        )}
      </div>
    </div>
  );
}
