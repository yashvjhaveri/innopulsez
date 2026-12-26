import type { Metadata } from "next";
import { ContactView } from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Innopulsez about the problem you want solved.",
};

export default function Page() {
  return (
    <main id="main">
      <ContactView />
    </main>
  );
}
