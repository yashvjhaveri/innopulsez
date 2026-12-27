import { Suspense } from "react";
import { ContactForm, ContactFormFromLink } from "@/components/ContactForm";
import { address, contactEmail } from "@/lib/content";

export function ContactView() {
  return (
    <section className="contact shell">
      <div className="stack">
        <h1>Tell us about the problem.</h1>
        <p className="lead">
          You do not need a specification. Describe what is slow, costly or missing, and what a good result would look like.
        </p>
        <h2>What happens next</h2>
        <ol className="next-steps">
          <li>We read your message and reply with questions or a time to talk.</li>
          <li>We tell you honestly whether we can help, and how we would begin.</li>
          <li>If it is a fit, we map the work and send you a written plan.</li>
        </ol>
        <p>
          Prefer to write directly? Email{" "}
          <a href={`mailto:${contactEmail}`} className="text-link">
            {contactEmail}
          </a>
        </p>
        <h2>Our office</h2>
        <address>
          {address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </address>
      </div>
      <Suspense fallback={<ContactForm />}>
        <ContactFormFromLink />
      </Suspense>
    </section>
  );
}
