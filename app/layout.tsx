import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/SmoothScroll";
import { companyData, siteName, siteUrl } from "@/lib/seo";
import "./globals.css";

// Loaded early, with a stand-in of the same width, so the text does not jump.
const display = localFont({
  src: "../node_modules/@fontsource-variable/anybody/files/anybody-latin-wdth-normal.woff2",
  variable: "--font-anybody",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
});
const body = localFont({
  src: "../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2",
  variable: "--font-hanken",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
};

export const viewport: Viewport = { themeColor: "#0f0d0d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        <JsonLd data={companyData} />
      </body>
    </html>
  );
}
