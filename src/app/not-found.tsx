import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap prose">
        <h1>Page not found</h1>
        <p>That address is not a page on this site.</p>
        <p>
          <Link href="/">Home</Link> · <Link href="/services">Services</Link> · <Link href="/get-a-quote">Get a quote</Link>
        </p>
      </div>
    </section>
  );
}
