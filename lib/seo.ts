import type { Metadata } from "next";
import { address, contactEmail } from "./content";

export const siteUrl = "https://innopulsez.xyz";
export const siteName = "Innopulsez";

type PageInfo = { title: string; description: string; path: string; image?: string; article?: boolean };

// Title, description, main address and sharing preview for one page.
// Images are in public/share.
export function pageMeta({ title, description, path, image = "home", article }: PageInfo): Metadata {
  const picture = { url: `/share/${image}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: article ? "article" : "website", siteName, locale: "en_US", url: path, title, description, images: [picture] },
    twitter: { card: "summary_large_image", title, description, images: [picture] },
  };
}

const company = { "@id": `${siteUrl}/#company` };

export const companyData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      ...company,
      name: siteName,
      url: siteUrl,
      logo: `${siteUrl}/icon.svg`,
      email: contactEmail,
      description: "Custom software, ERP systems, automation pipelines, dashboards, websites, apps and AI agents.",
      address: {
        "@type": "PostalAddress",
        streetAddress: address[0],
        addressLocality: "Roanoke",
        addressRegion: "VA",
        postalCode: "24019",
        addressCountry: "US",
      },
      employee: {
        "@type": "Person",
        name: "Dr. Kamlesh Jhaveri",
        jobTitle: "Chief Executive Officer & Managing Director",
      },
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#site`, name: siteName, url: siteUrl, publisher: company },
  ],
};

function trail(section: { name: string; path: string }, name: string, path: string) {
  const steps = [{ name: "Home", path: "" }, section, { name, path }];
  return {
    "@type": "BreadcrumbList",
    itemListElement: steps.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.name, item: siteUrl + s.path })),
  };
}

export function serviceData(s: { slug: string; name: string; line: string }) {
  const path = `/services/${s.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", name: s.name, description: s.line, url: siteUrl + path, provider: company },
      trail({ name: "Services", path: "/services" }, s.name, path),
    ],
  };
}

export function articleData(a: { slug: string; title: string; summary: string; service: string }) {
  const path = `/insights/${a.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: a.title,
        description: a.summary,
        image: `${siteUrl}/share/${a.service}.jpg`,
        mainEntityOfPage: siteUrl + path,
        author: { "@type": "Organization", name: siteName, url: siteUrl },
        publisher: company,
      },
      trail({ name: "Insights", path: "/insights" }, a.title, path),
    ],
  };
}
