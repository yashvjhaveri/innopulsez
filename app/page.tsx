import type { Metadata } from "next";
import { HomeView } from "@/components/views/HomeView";
import { pageMeta } from "@/lib/seo";

const title = "Innopulsez | Custom software, ERP, automation, web and apps";

export const metadata: Metadata = {
  ...pageMeta({
    title,
    description:
      "Innopulsez designs and builds custom software, ERP systems, automation pipelines, dashboards, websites, apps and AI agents.",
    path: "/",
  }),
  title: { absolute: title },
};

export default function Home() {
  return (
    <main id="main">
      <HomeView />
    </main>
  );
}
