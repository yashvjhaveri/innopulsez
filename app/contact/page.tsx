import { ContactView } from "@/components/views/ContactView";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Tell Innopulsez about the problem you want solved.",
  path: "/contact",
});

export default function Page() {
  return (
    <main id="main">
      <ContactView />
    </main>
  );
}
