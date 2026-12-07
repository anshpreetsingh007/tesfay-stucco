import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetailView from "@/components/ServiceDetailView";
import { SERVICES_CONTENT, getServiceBySlug } from "@/data/siteContent";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES_CONTENT.items.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found | Tesfay Stucco Inc",
    };
  }

  return {
    title: `${service.title} | Tesfay Stucco Inc`,
    description: `${service.description} ${service.overview}`,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}
