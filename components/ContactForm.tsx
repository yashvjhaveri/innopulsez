"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { contactEmail } from "@/lib/content";
import { services } from "@/lib/services";

const timings = ["As soon as possible", "In the next few months", "Just exploring"];

// Ticks the service when the visitor comes from a service page.
export function ContactFormFromLink() {
  return <ContactForm asked={useSearchParams().get("service")} />;
}

// There is no mail server, so the form writes the email and the visitor sends it.
export function ContactForm({ asked }: { asked?: string | null }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [brief, setBrief] = useState("");
  const [copied, setCopied] = useState<"" | "yes" | "no">("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const found: Record<string, string> = {};
    if (!value("name")) found.name = "Add your name so we know who to reply to.";
    if (!/^\S+@\S+\.\S+$/.test(value("email"))) found.email = "Enter an email address like name@example.com.";
    if (value("message").length < 20) found.message = "Add a sentence or two about the problem.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      setBrief("");
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const text = [
      `Name: ${value("name")}`,
      value("company") ? `Company: ${value("company")}` : null,
      `Email: ${value("email")}`,
      `Interested in: ${data.getAll("service").join(", ") || "Not sure yet"}`,
      `Timing: ${value("timing")}`,
      "",
      value("message"),
    ]
      .filter((line) => line !== null)
      .join("\n");
    setBrief(text);
    setCopied("");
    const subject = `Project enquiry from ${value("company") || value("name")}`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  };

  const field = (name: string) => ({
    id: name,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: string) =>
    errors[name] && (
      <span id={`${name}-error`} className="field-error">
        {errors[name]}
      </span>
    );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="form-pair">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input {...field("name")} autoComplete="name" />
          {error("name")}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input {...field("email")} type="email" autoComplete="email" />
          {error("email")}
        </div>
      </div>
      <div className="field">
        <label htmlFor="company">Company (optional)</label>
        <input {...field("company")} autoComplete="organization" />
      </div>
      <fieldset>
        <legend>What are you interested in?</legend>
        <div className="chips">
          {services.map((s) => (
            <label key={s.slug}>
              <input type="checkbox" name="service" value={s.name} defaultChecked={asked === s.slug} />
              <span>{s.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="message">What is the problem, and what would a good result look like?</label>
        <textarea {...field("message")} rows={6} />
        {error("message")}
      </div>
      <div className="field">
        <label htmlFor="timing">When would you like to start?</label>
        <select id="timing" name="timing">
          {timings.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn">
        Write the email
      </button>
      <p className="form-note">This opens your email app with everything filled in. Nothing is sent until you press send there.</p>
      <div role="status">
        {brief && (
          <div className="form-done">
            <p>
              Your email is ready. If your email app did not open, copy the text and send it to {contactEmail}.
            </p>
            <button type="button" className="btn btn-small" onClick={copy}>
              {copied === "yes" ? "Copied" : "Copy the text"}
            </button>
            {(copied === "no" || copied === "") && <pre>{brief}</pre>}
          </div>
        )}
      </div>
    </form>
  );
}
