import { AboutView } from "@/components/views/AboutView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About the company",
  description: "Innopulsez is one team that plans, designs, builds and looks after the systems behind a business.",
  path: "/about",
});

export default function Page() {
  return (
    <main id="main">
      <AboutView />
    </main>
  );
}
