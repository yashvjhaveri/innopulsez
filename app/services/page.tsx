import type { Metadata } from "next";
import { ServicesView } from "@/components/views/ServicesView";

export const metadata: Metadata = {
  title: "Services",
  description: "Custom software, ERP systems, automation pipelines, dashboards, websites, apps and AI agents, explained in plain words.",
};

export default function Page() {
  return (
    <main id="main">
      <ServicesView />
    </main>
  );
}
