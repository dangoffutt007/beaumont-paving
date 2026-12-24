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
            Commercial paving quotes for Beaumont and the Golden Triangle. We take the request, then
            connect the property with a Southeast Texas paving crew. This site is a quote and referral
            service, not a contractor.
          </p>
          <p className="fine">
            No customer reviews, ratings, license numbers, or street address are published here.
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
