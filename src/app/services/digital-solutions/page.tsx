import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { pageMetadata } from "@/lib/seo";

const page = servicePages["digital-solutions"];

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: "/services/digital-solutions",
});

export default function DigitalSolutionsPage() {
  return <ServiceDetail page={page} />;
}
