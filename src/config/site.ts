export const site = {
  name: "Beaumont Paving",
  legalName: "Beaumont Paving",
  domain: "beaumontpaving.com",
  url: "https://beaumontpaving.com",
  phoneDisplay: "(409) 257-7044",
  phoneTel: "+14092577044",
  locale: "en_US",
  region: "Beaumont, TX",
  tagline: "Commercial paving quotes for Beaumont lots that sit on clay, rain, and truck traffic",
  description:
    "Beaumont Paving takes commercial asphalt quote requests for Beaumont, Port Arthur, Nederland, Lumberton, Orange, Groves, and Vidor, then connects the property with a Southeast Texas paving crew. The site is a quote and referral service, not a paving contractor.",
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
