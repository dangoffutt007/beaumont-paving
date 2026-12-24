import { site } from "@/config/site";
import { areas, extraCommunities } from "@/content/areas";
import { costRows } from "@/content/costs";
import { services } from "@/content/services";

export function GET() {
  const body = `# ${site.name}

> ${site.description}

Beaumont Paving is a commercial asphalt quote and referral service for Beaumont, Texas and the Golden Triangle. It connects property managers, business owners, and industrial facility managers with Southeast Texas paving crews. It is not a paving contractor. The site does not publish customer reviews, ratings, license numbers, or a street address.

- Website: ${site.url}
- Phone: ${site.phoneDisplay}
- Quote: ${site.url}/get-a-quote
- Cost guide: ${site.url}/cost-guide
- FAQ: ${site.url}/faq

## Services

${services.map((service) => `- ${service.name}: ${site.url}/services/${service.slug} — ${service.summary}`).join("\n")}

## Service areas

${areas.map((area) => `- ${area.city}, TX: ${site.url}/service-areas/${area.slug}`).join("\n")}
${extraCommunities.map((community) => `- ${community.name}, TX: served; request a quote and name the city`).join("\n")}

Highways and corridors commonly referenced: I-10, US-69, US-96, Highway 73, Twin City Highway, and US-96 through Lumberton.

## Typical Southeast Texas cost ranges

These are planning estimates, not quotes.

${costRows.map((row) => `- ${row.method}: ${row.range}. ${row.bestFor}.`).join("\n")}

Light commercial parking is often about 2–3 inches of asphalt over a compacted base. Heavy truck or 18-wheeler courts often need about 4 inches or more of asphalt and a stronger base. Overlay fits a sound base. Full-depth replacement fits structural failure.

## Local conditions

Beaumont and the Golden Triangle lots are affected by expansive clay, heavy rainfall, flat drainage, and petrochemical or industrial truck loads. Drainage and base preparation are part of a durable pavement section.

## How to request a quote

Call ${site.phoneDisplay} or submit ${site.url}/get-a-quote with name, company or property, phone, email, service, approximate size, city, and project details.
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
