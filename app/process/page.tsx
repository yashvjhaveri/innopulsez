import type { Metadata } from "next";
import { ProcessView } from "@/components/views/ProcessView";

export const metadata: Metadata = {
  title: "Process",
  description: "How a project with Innopulsez runs, from the first call to launch, and what you receive at each step.",
};

export default function Page() {
  return (
    <main id="main">
      <ProcessView />
    </main>
  );
}
