export const site = {
  name: "Beaumont Paving",
  legalName: "Beaumont Paving",
  domain: "beaumontpaving.com",
  url: "https://beaumontpaving.com",
  phoneDisplay: "(409) 555-0194",
  phoneTel: "+14095550194",
  locale: "en_US",
  region: "Beaumont, TX",
  tagline: "Commercial asphalt paving quotes for Beaumont and the Golden Triangle",
  description:
    "Beaumont Paving is a local commercial paving quote and service network. We connect property owners, managers, and industrial facilities in Beaumont, Port Arthur, Nederland, Lumberton, Orange, Groves, and Vidor with vetted Southeast Texas paving crews.",
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/cost-guide", label: "Cost Guide" },
  { href: "/faq", label: "FAQ" },
  { href: "/get-a-quote", label: "Get a Quote" },
] as const;

export const serviceOptions = [
  "Commercial asphalt paving",
  "Parking lot paving or resurfacing",
  "Asphalt repair and patching",
  "Sealcoating and crack sealing",
  "Parking lot striping and ADA",
  "Industrial heavy-duty paving",
  "Not sure — need a site assessment",
] as const;

export const cityOptions = [
  "Beaumont",
  "Port Arthur",
  "Nederland",
  "Lumberton",
  "Orange",
  "Groves",
  "Vidor",
  "Other Golden Triangle",
] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return site.url;
  return `${site.url}${path}`;
}
