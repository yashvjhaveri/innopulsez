import { WorkView } from "@/components/views/WorkView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Concept builds with working demos",
  description: "Concept builds from Innopulsez with working demos of an order pipeline, a sales dashboard and an ERP.",
  path: "/work",
  image: "business-dashboards",
});

export default function Page() {
  return (
    <main id="main">
      <WorkView />
    </main>
  );
}
