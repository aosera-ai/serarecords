import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell missing">
      <p className="eyebrow"><i /> Sera Records</p>
      <h1>Page not found.</h1>
      <Link className="button button-accent" href="/">Back to the studio <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
