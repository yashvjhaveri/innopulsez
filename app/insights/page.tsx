import type { Metadata } from "next";
import { InsightsView } from "@/components/views/InsightsView";

export const metadata: Metadata = {
  title: "Insights",
  description: "Plain guides on what to build, what to buy and what to automate first.",
};

export default function Page() {
  return (
    <main id="main">
      <InsightsView />
    </main>
  );
}
