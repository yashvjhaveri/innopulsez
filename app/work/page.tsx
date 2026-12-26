import type { Metadata } from "next";
import { WorkView } from "@/components/views/WorkView";

export const metadata: Metadata = {
  title: "Work",
  description: "Concept builds from Innopulsez with working demos of an order pipeline, a sales dashboard and an ERP.",
};

export default function Page() {
  return (
    <main id="main">
      <WorkView />
    </main>
  );
}
