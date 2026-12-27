import { InsightsView } from "@/components/views/InsightsView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Guides to software, ERP and automation decisions",
  description: "Plain guides on what to build, what to buy and what to automate first.",
  path: "/insights",
});

export default function Page() {
  return (
    <main id="main">
      <InsightsView />
    </main>
  );
}
