import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ServiceView } from "@/components/views/ServiceView";
import { pageMeta, serviceData } from "@/lib/seo";
import { findService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  return pageMeta({ title: service.searchTitle, description: service.line, path: `/services/${service.slug}`, image: service.slug });
}

export default async function Page({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  return (
    <main id="main">
      <ServiceView service={service} />
      <JsonLd data={serviceData(service)} />
    </main>
  );
}
