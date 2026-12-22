import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? site.url : `${site.url}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["PavingContractor", "LocalBusiness"],
    name: site.name,
    url: site.url,
    telephone: site.phoneTel,
    description: site.description,
    areaServed: [
      "Beaumont, TX",
      "Port Arthur, TX",
      "Nederland, TX",
      "Lumberton, TX",
      "Orange, TX",
      "Groves, TX",
      "Vidor, TX",
    ].map((name) => ({ "@type": "City", name })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Beaumont",
      addressRegion: "TX",
      addressCountry: "US",
    },
    knowsAbout: [
      "Commercial asphalt paving",
      "Parking lot resurfacing",
      "Asphalt repair",
      "Sealcoating",
      "Parking lot striping",
      "ADA parking layout",
      "Industrial heavy-duty paving",
    ],
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    serviceType: name,
    provider: {
      "@type": "PavingContractor",
      name: site.name,
      telephone: site.phoneTel,
      url: site.url,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Golden Triangle, Texas",
    },
  };
}
