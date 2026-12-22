import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { areas, extraCommunities } from "@/content/areas";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Commercial Paving Service Areas | Beaumont & Golden Triangle",
  description:
    "Commercial asphalt paving service areas: Beaumont, Port Arthur, Nederland, Orange, Lumberton, Groves, and Vidor, TX.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Service areas", path: "/service-areas" },
        ])}
      />
      <section className="page-hero">
        <div className="wrap">
          <p className="breadcrumbs"><Link href="/">Home</Link> / Service areas</p>
          <h1>Golden Triangle service areas</h1>
          <p>
            Commercial paving quote requests for Beaumont, Port Arthur, Nederland, Orange, Lumberton, Groves, and Vidor.
            City pages cover local highways, commercial corridors, and site conditions.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap cards">
          {areas.map((area) => (
            <Link className="card" key={area.slug} href={`/service-areas/${area.slug}`}>
              <h2>{area.city}, TX</h2>
              <p>{area.summary}</p>
            </Link>
          ))}
        </div>
        <div className="wrap" style={{ marginTop: "1.5rem" }}>
          <h2>Also serving</h2>
          <div className="grid-2">
            {extraCommunities.map((community) => (
              <article className="card" key={community.name}>
                <h3>{community.name}, TX</h3>
                <p>{community.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
