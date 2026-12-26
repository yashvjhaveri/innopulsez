import type { Metadata, Viewport } from "next";
import "@fontsource-variable/anybody/wdth.css";
import "@fontsource-variable/hanken-grotesk/wght.css";
import { PaletteSwitch } from "@/components/PaletteSwitch";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://innopulsez.xyz"),
  title: {
    default: "Innopulsez | Software, ERPs, automation, web and apps",
    template: "%s | Innopulsez",
  },
  description:
    "Innopulsez designs and builds custom software, ERP systems, automation pipelines, dashboards, websites, apps and AI agents.",
};

export const viewport: Viewport = { themeColor: "#0f0d0d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-palette="black">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        {children}
        <SiteFooter />
        <PaletteSwitch />
      </body>
    </html>
  );
}
