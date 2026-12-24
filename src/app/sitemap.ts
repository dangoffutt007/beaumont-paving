import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { areas } from "@/content/areas";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.map((service) => `/services/${service.slug}`),
    "/service-areas",
    ...areas.map((area) => `/service-areas/${area.slug}`),
    "/cost-guide",
    "/faq",
    "/get-a-quote",
  ];

  return paths.map((path) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
    lastModified: new Date("2026-12-24"),
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
