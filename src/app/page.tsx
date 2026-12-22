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

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessJsonLd()} />
      <JsonLd data={faqJsonLd(homeFaqs)} />
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="eyebrow">Beaumont · Golden Triangle · Commercial only</p>
            <h1>Commercial asphalt paving for Beaumont properties</h1>
            <p className="lead">
              Quote requests for parking lots, truck courts, resurfacing, sealcoating, striping, and asphalt repair
              across Beaumont, Port Arthur, Nederland, Lumberton, Orange, Groves, and Vidor.
            </p>
            <ul className="hero-points">
              <li>Built around Gulf Coast clay, drainage, and heavy rainfall</li>
              <li>Separate guidance for car lots and 18-wheeler courts</li>
              <li>Free estimate requests for property managers and facility teams</li>
            </ul>
            <p style={{ marginTop: "1.2rem" }}>
              <a className="btn btn-amber" href={`tel:${site.phoneTel}`}>Call {site.phoneDisplay}</a>
            </p>
          </div>
          <div className="panel" id="quote">
            <h2>Request a quote</h2>
            <p className="muted">Tell us the property, the city, and the approximate size.</p>
            <QuoteForm compact />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Commercial paving services</h2>
            <p className="muted">
              Each service page covers local conditions, typical specifications, process steps, and a quote form.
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

      <section className="section section-concrete">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Local conditions</p>
            <h2>Why Golden Triangle lots need a different spec</h2>
          </div>
          <div className="grid-3">
            <article className="reason">
              <h3>Expansive clay</h3>
              <p>
                Beaumont clay swells when wet and shrinks when dry. Thin pavement over soft spots cracks, pumps, and settles.
                Base preparation and undercutting are part of a durable local section.
              </p>
            </article>
            <article className="reason">
              <h3>Rain and flat drainage</h3>
              <p>
                Southeast Texas storms leave water on flat lots. Ponding softens the base and strips binder.
                Grades, inlets, and mill-and-overlay decisions matter as much as the surface mix.
              </p>
            </article>
            <article className="reason">
              <h3>Industrial truck loads</h3>
              <p>
                Refineries, ports, and the warehouses that serve them put tractor-trailers on private pavement.
                A car-lot thickness is the wrong default for a truck court, dumpster pad, or gate apron.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Planning ranges</p>
            <h2>Transparent commercial cost overview</h2>
            <p className="muted">
              Typical Southeast Texas estimates for planning. These are not bids. Square footage, base condition, and truck traffic change the price.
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

      <section className="section section-concrete">
        <div className="wrap grid-2">
          <div>
            <p className="eyebrow">Questions</p>
            <h2>Commercial paving FAQ</h2>
            <FaqList items={homeFaqs} />
            <p><Link href="/faq">See the full FAQ</Link></p>
          </div>
          <div>
            <p className="eyebrow">Service area</p>
            <h2>Beaumont and the Golden Triangle</h2>
            <div className="map-panel">
              <svg viewBox="0 0 420 280" role="img" aria-label="Schematic map of Beaumont and Golden Triangle service cities">
                <rect width="420" height="280" fill="#1d2226" />
                <path d="M40 150 H380" stroke="#3a444b" strokeWidth="6" />
                <path d="M210 30 V250" stroke="#3a444b" strokeWidth="4" />
                <text x="48" y="142" fill="#9aa3a8" fontSize="11">I-10</text>
                <text x="218" y="48" fill="#9aa3a8" fontSize="11">US-69 / US-96</text>
                <circle cx="200" cy="128" r="10" fill="#E5A00D" />
                <text x="148" y="118" fill="white" fontSize="14">Beaumont</text>
                <circle cx="200" cy="52" r="7" fill="#f4f1ea" />
                <text x="214" y="56" fill="white" fontSize="13">Lumberton</text>
                <circle cx="132" cy="196" r="7" fill="#f4f1ea" />
                <text x="58" y="200" fill="white" fontSize="13">Nederland</text>
                <circle cx="168" cy="236" r="7" fill="#f4f1ea" />
                <text x="182" y="248" fill="white" fontSize="13">Port Arthur</text>
                <circle cx="340" cy="150" r="7" fill="#f4f1ea" />
                <text x="300" y="176" fill="white" fontSize="13">Orange</text>
                <circle cx="168" cy="214" r="5" fill="#E5A00D" />
                <text x="108" y="228" fill="#E5A00D" fontSize="12">Groves</text>
                <circle cx="268" cy="108" r="5" fill="#E5A00D" />
                <text x="278" y="104" fill="#E5A00D" fontSize="12">Vidor</text>
              </svg>
            </div>
            <ul className="area-list" style={{ marginTop: "0.8rem" }}>
              {areas.map((area) => (
                <li key={area.slug}>
                  <Link href={`/service-areas/${area.slug}`}>{area.city}</Link>
                </li>
              ))}
              {extraCommunities.map((community) => (
                <li key={community.name}>
                  <Link href="/get-a-quote">{community.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
