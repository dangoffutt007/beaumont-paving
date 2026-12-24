import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/config/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get a Commercial Paving Quote in Beaumont, TX | Beaumont Paving",
  description:
    "Request a free commercial asphalt paving estimate for Beaumont, Port Arthur, Nederland, Lumberton, Orange, Groves, or Vidor. Call (409) 257-7044.",
  path: "/get-a-quote",
});

export default function QuotePage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Get a quote", path: "/get-a-quote" },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumbs"><Link href="/">Home</Link> / Get a quote</p>
          <h1>Tell us about the commercial lot</h1>
          <p>
            For property managers, business owners, and facility teams in Beaumont and the Golden Triangle.
            Call <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or send the form. Residential driveways are outside this service.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap quote-layout">
          <div className="prose">
            <h2>What helps a Golden Triangle estimate</h2>
            <ul>
              <li>Approximate square footage or stall count</li>
              <li>Whether the lot is asphalt, concrete, gravel, or a mix</li>
              <li>The heaviest vehicle that uses the pavement, including garbage and delivery trucks</li>
              <li>Whether the same stalls pond after rain</li>
              <li>Whether tenants, patients, or residents need parking kept open</li>
              <li>The nearest major road, especially if the driveway opens onto a highway</li>
            </ul>
            <p>
              Submitting this form does not obligate you to hire a crew. Beaumont Paving is a quote and referral
              service that connects commercial properties with Southeast Texas paving crews.
            </p>
            <p>
              Prefer to talk? <a href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>.
            </p>
          </div>
          <div className="panel">
            <h2>Quote request</h2>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
