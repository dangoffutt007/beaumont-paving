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
          <h1>Each Golden Triangle city has a different lot problem</h1>
          <p>
            Commercial quote requests for Beaumont, Port Arthur, Nederland, Orange, Lumberton, Groves, and Vidor.
            Open a city page for the roads, property types, and details that belong on that request.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap cards">
          {areas.map((area) => (
            <Link className="card" key={area.slug} href={`/service-areas/${area.slug}`}>
              <h2>{area.city}, TX</h2>
              <p>{area.summary}</p>
              <p className="muted">{area.kicker}</p>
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
