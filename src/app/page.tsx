import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceIcon } from "@/components/ServiceIcon";
import { site } from "@/config/site";
import { areas, extraCommunities } from "@/content/areas";
import { costRows } from "@/content/costs";
import { homeFaqs } from "@/content/faqs";
import { services } from "@/content/services";
import { businessJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Commercial Asphalt Paving in Beaumont, TX | Beaumont Paving",
  description:
    "Commercial asphalt paving, parking lot resurfacing, sealcoating, striping, and repair quotes for Beaumont and the Golden Triangle. Call (409) 257-7044.",
  path: "/",
});

const lotTypes = [
  {
    title: "Retail that has to stay open",
    text: "West-side Beaumont centers on Dowlen and Phelan, Mid County strips, and Lumberton highway retail usually need phasing. Saturday traffic, cart paths, and accessible stalls belong in the estimate.",
  },
  {
    title: "Clinics, churches, and schools",
    text: "These lots fill on a schedule. The accessible route to the door, drop-off lanes, and a short closure window matter as much as the asphalt thickness.",
  },
  {
    title: "Truck courts and plant-support yards",
    text: "Port Arthur, Orange, and the industrial sides of Beaumont put tractor-trailers on private pavement. Quote the gate, the first turn, and the dock separately from the employee stalls.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessJsonLd()} />
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Commercial lots only · Beaumont and the Golden Triangle</p>
            <h1>The lot ponds after every Gulf storm. Start there.</h1>
            <p className="lead">
              Beaumont Paving takes commercial quote requests for parking lots, truck courts, resurfacing,
              sealcoating, striping, and repair. The work sits on Beaumont clay, nearly flat ground, and
              about 60 inches of rain a year. A useful estimate starts with drainage, the base, and the
              heaviest vehicle that actually uses the pavement.
            </p>
            <ul className="hero-points">
              <li>Car lots and 18-wheeler courts are priced as different sections</li>
              <li>Property managers can keep tenants parked by phasing the work</li>
              <li>Call {site.phoneDisplay} or send the form with the city and approximate size</li>
            </ul>
            <p className="hero-actions">
              <a className="btn btn-amber" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
              <Link className="btn btn-ghost" href="/service-areas/beaumont-tx">Beaumont lot notes</Link>
            </p>
          </div>
          <div className="panel" id="quote">
            <h2>Request a commercial quote</h2>
            <p className="muted">Property, city, approximate size, and whether trucks use the lot.</p>
            <QuoteForm compact />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Who this is for</p>
            <h2>Different Golden Triangle lots fail in different places</h2>
            <p className="muted">
              A clinic lot, a Saturday retail lot, and a truck court should not share one generic paving pitch.
              Tell us which kind of property you manage.
            </p>
          </div>
          <div className="grid-3">
            {lotTypes.map((item) => (
              <article className="reason" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-concrete">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Commercial paving work we take requests for</h2>
            <p className="muted">
              Each service page covers when the method fits, when it does not, and what a Southeast Texas
              estimate should actually list.
            </p>
          </div>
          <div className="cards">
            {services.map((service) => (
              <Link className="card" key={service.slug} href={`/services/${service.slug}`}>
                <ServiceIcon slug={service.slug} />
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Local ground and weather</p>
            <h2>Why a copied lot spec fails in Beaumont</h2>
          </div>
          <div className="grid-3">
            <article className="reason">
              <h3>Beaumont clay</h3>
              <p>
                The local soil series is poorly drained clay that swells when wet and shrinks when dry.
                Thin pavement over a soft spot cracks, pumps, and settles. Base preparation is part of the job.
              </p>
            </article>
            <article className="reason">
              <h3>Rain that sits</h3>
              <p>
                Beaumont climate normals put annual rainfall near 60 inches. Flat lots hold water in the same
                stalls after ordinary storms. An overlay that copies a failed grade keeps the pond.
              </p>
            </article>
            <article className="reason">
              <h3>Plant and port trucks</h3>
              <p>
                Refineries, ports, and the warehouses that serve them put tractor-trailers on private pavement.
                A car-lot thickness is the wrong default for a truck court, dumpster pad, or gate apron.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-concrete">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Planning ranges</p>
            <h2>What commercial work often costs here</h2>
            <p className="muted">
              Typical Southeast Texas estimates for planning. These are not bids. Square footage, base condition,
              and truck traffic change the price.
            </p>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Method</th>
                  <th>Typical range</th>
                  <th>Best fit</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((row) => (
                  <tr key={row.method}>
                    <td>{row.method}</td>
                    <td>{row.range}</td>
                    <td>{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link href="/cost-guide">Read the Beaumont commercial asphalt cost guide</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid-2">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>What property managers ask first</h2>
            <FaqList items={homeFaqs} />
            <p><Link href="/faq">See the full FAQ</Link></p>
          </div>
          <div>
            <p className="eyebrow">Service area</p>
            <h2>Each city has its own lot problems</h2>
            <p className="muted">
              Open the city page for the roads, property types, and details that belong on that request.
              Groves and Vidor are covered on the quote form.
            </p>
            <div className="city-cards">
              {areas.map((area) => (
                <Link className="city-card" key={area.slug} href={`/service-areas/${area.slug}`}>
                  <strong>{area.city}</strong>
                  <span>{area.summary}</span>
                </Link>
              ))}
              {extraCommunities.map((community) => (
                <Link className="city-card" key={community.name} href="/get-a-quote">
                  <strong>{community.name}</strong>
                  <span>{community.note}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Send the city, the size, and the truck traffic"
        text="That is enough to start a commercial estimate. Call if you would rather talk it through."
      />
    </>
  );
}
