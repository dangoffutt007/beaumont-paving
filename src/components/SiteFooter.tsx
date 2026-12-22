import Link from "next/link";
import { site } from "@/config/site";
import { areas } from "@/content/areas";
import { services } from "@/content/services";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <h2>{site.name}</h2>
          <p>
            A local commercial paving quote and service network for Beaumont and the Golden Triangle.
            We connect property owners, managers, and facility teams with vetted Southeast Texas paving crews.
          </p>
          <p className="fine">
            This site does not publish customer reviews, ratings, license numbers, or a street address.
            Cost figures are planning ranges, not bids.
          </p>
        </div>
        <div>
          <h2>Services</h2>
          <p>
            {services.map((service) => (
              <span key={service.slug}>
                <Link href={`/services/${service.slug}`}>{service.shortName}</Link>
                <br />
              </span>
            ))}
          </p>
        </div>
        <div>
          <h2>Service areas</h2>
          <p>
            {areas.map((area) => (
              <span key={area.slug}>
                <Link href={`/service-areas/${area.slug}`}>{area.city}, TX</Link>
                <br />
              </span>
            ))}
            Groves, TX
            <br />
            Vidor, TX
          </p>
          <p>
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            <br />
            <Link href="/get-a-quote">Get a quote</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
