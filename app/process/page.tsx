import { ProcessView } from "@/components/views/ProcessView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How a software project runs, step by step",
  description: "How a project with Innopulsez runs, from the first call to launch, and what you receive at each step.",
  path: "/process",
  image: "automation-pipelines",
});

export default function Page() {
  return (
    <main id="main">
      <ProcessView />
    </main>
  );
}
