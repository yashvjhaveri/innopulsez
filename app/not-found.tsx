import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="page-head shell">
      <h1>That page is not here.</h1>
      <div className="stack">
        <p className="lead">The link may be old, or the address may have a typo.</p>
        <Link href="/" className="btn">
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
