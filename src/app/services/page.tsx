import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Commercial Paving Services in Beaumont, TX | Beaumont Paving",
  description:
    "Commercial asphalt paving, parking lot resurfacing, repair, sealcoating, striping, ADA layout, and industrial paving for Beaumont and the Golden Triangle.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumbs"><Link href="/">Home</Link> / Services</p>
          <h1>Commercial paving services for Golden Triangle lots</h1>
          <p>
            New commercial asphalt, resurfacing, repair, sealcoating, striping and ADA layout, and heavy-duty
            industrial pavement. Each page says when the method fits a Beaumont-area lot, and when it does not.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap cards">
          {services.map((service) => (
            <Link className="card" key={service.slug} href={`/services/${service.slug}`}>
              <ServiceIcon slug={service.slug} />
              <h2>{service.name}</h2>
              <p>{service.summary}</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
