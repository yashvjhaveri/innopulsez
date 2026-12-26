import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/views/ServiceView";
import { findService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  return { title: service?.name, description: service?.line };
}

export default async function Page({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  return (
    <main id="main">
      <ServiceView service={service} />
    </main>
  );
}
