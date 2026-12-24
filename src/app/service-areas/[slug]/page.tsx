import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { QuoteForm } from "@/components/QuoteForm";
import { areas, getArea } from "@/content/areas";
import { services } from "@/content/services";
import { breadcrumbJsonLd, businessJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((area) => ({ slug: area.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  return pageMetadata({
    title: area.title,
    description: area.description,
    path: `/service-areas/${area.slug}`,
  });
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();
  const path = `/service-areas/${area.slug}`;

  return (
    <>
      <JsonLd data={businessJsonLd()} />
      <JsonLd data={faqJsonLd(area.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service areas", path: "/service-areas" },
          { name: `${area.city}, TX`, path },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumbs">
            <Link href="/">Home</Link> / <Link href="/service-areas">Service areas</Link> / {area.city}
          </p>
          <p className="eyebrow">{area.kicker}</p>
          <h1>{area.h1}</h1>
          <p>{area.hero}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap quote-layout">
          <article className="prose">
            <div className="note">
              <strong>{area.note.title}.</strong> {area.note.text}
            </div>
            {area.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </section>
            ))}
            <h2>What to send with a {area.city} request</h2>
            <ul className="ask-list">
              {area.askFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Roads people use to place a {area.city} site</h2>
            <ul className="chip-row">
              {area.corridors.map((corridor) => (
                <li key={corridor}>{corridor}</li>
              ))}
            </ul>
            <h2>Location references, not a project list</h2>
            <p className="muted">
              These names help a crew find the property. They are not a claim of work at that landmark.
            </p>
            <ul className="chip-row">
              {area.landmarks.map((landmark) => (
                <li key={landmark}>{landmark}</li>
              ))}
            </ul>
            <h2>Commercial services for {area.city} properties</h2>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.name}</Link>
                </li>
              ))}
            </ul>
            <h2>{area.city} paving questions</h2>
            <FaqList items={area.faqs} />
          </article>
          <aside className="panel">
            <h2>Quote a {area.city} property</h2>
            <p className="muted">Commercial lots only. Include the road, the size, and the heaviest vehicle.</p>
            <QuoteForm compact />
          </aside>
        </div>
      </section>
      <CtaBand
        title={`Tell us about the ${area.city} lot`}
        text="The road, the approximate size, and whether trucks use the pavement are enough to start. A coordinator will follow up."
      />
    </>
  );
}
