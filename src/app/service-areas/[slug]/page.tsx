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
          <h1>Commercial asphalt paving in {area.city}, TX</h1>
          <p>{area.hero}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap quote-layout">
          <article className="prose">
            {area.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </section>
            ))}
            <h2>Highways and commercial corridors</h2>
            <ul>
              {area.corridors.map((corridor) => (
                <li key={corridor}>{corridor}</li>
              ))}
            </ul>
            <h2>Local landmarks and reference points</h2>
            <p className="muted">These names help locate a property. They are not a list of completed projects.</p>
            <ul>
              {area.landmarks.map((landmark) => (
                <li key={landmark}>{landmark}</li>
              ))}
            </ul>
            <h2>Services available for {area.city} properties</h2>
            <ul>
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`}>{service.name}</Link>
                </li>
              ))}
            </ul>
            <h2>{area.city} paving FAQ</h2>
            <FaqList items={area.faqs} />
          </article>
          <aside className="panel">
            <h2>Quote a {area.city} property</h2>
            <QuoteForm compact />
          </aside>
        </div>
      </section>
      <CtaBand title={`Request a ${area.city} paving estimate`} />
    </>
  );
}
