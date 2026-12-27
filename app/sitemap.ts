import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { navLinks } from "@/lib/content";
import { siteUrl } from "@/lib/seo";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    ...navLinks.map((l) => l.href),
    "/contact",
    ...services.map((s) => `/services/${s.slug}`),
    ...articles.map((a) => `/insights/${a.slug}`),
  ];
  return paths.map((path) => ({ url: siteUrl + path }));
}
