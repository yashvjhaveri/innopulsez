import { ServicesView } from "@/components/views/ServicesView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Software, ERP, automation, web and app services",
  description: "Custom software, ERP systems, automation pipelines, dashboards, websites, apps and AI agents, explained in plain words.",
  path: "/services",
  image: "custom-software",
});

export default function Page() {
  return (
    <main id="main">
      <ServicesView />
    </main>
  );
}
