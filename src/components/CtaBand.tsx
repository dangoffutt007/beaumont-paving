import Link from "next/link";
import { site } from "@/config/site";

export function CtaBand({
  title = "Request a commercial paving estimate",
  text = "Tell us the city, the approximate size, and whether the lot sees truck traffic. A coordinator will follow up.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="header-actions">
          <Link className="btn btn-dark" href="/get-a-quote">Get a quote</Link>
          <a className="btn btn-dark" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
        </div>
      </div>
    </section>
  );
}
