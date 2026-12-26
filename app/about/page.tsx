import type { Metadata } from "next";
import { AboutView } from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "About",
  description: "Innopulsez is one team that plans, designs, builds and looks after the systems behind a business.",
};

export default function Page() {
  return (
    <main id="main">
      <AboutView />
    </main>
  );
}
