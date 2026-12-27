import type { Metadata } from "next";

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
