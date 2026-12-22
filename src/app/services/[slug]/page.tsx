import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { getService, services } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;

  return (
    <>
      <JsonLd data={serviceJsonLd({ name: service.name, description: service.description, path })} />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.name, path },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumbs">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}
          </p>
          <h1>{service.name} in Beaumont, TX</h1>
          <p>{service.hero}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap quote-layout">
          <article className="prose">
            {service.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </section>
            ))}
            <h2>Typical specifications</h2>
            <ul className="spec-list">
              {service.specs.map((spec) => (
                <li key={spec.label}><strong>{spec.label}.</strong> {spec.value}</li>
              ))}
            </ul>
            <h2>Process</h2>
            <ol className="steps">
              {service.steps.map((step) => (
                <li key={step.title}><strong>{step.title}.</strong> {step.detail}</li>
              ))}
            </ol>
            <h2>{service.shortName} FAQ</h2>
            <FaqList items={service.faqs} />
          </article>
          <aside className="panel">
            <h2>Quote this service</h2>
            <p className="muted">Commercial properties in Beaumont and the Golden Triangle.</p>
            <QuoteForm compact />
          </aside>
        </div>
      </section>
      <CtaBand title={`Request a ${service.shortName.toLowerCase()} estimate`} />
    </>
  );
}
