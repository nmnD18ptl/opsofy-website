import type { Metadata } from "next";
import { servicePages } from "@/content/services";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { pageMetadata } from "@/lib/seo";

const page = servicePages.automation;

export const metadata: Metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: "/services/automation",
});

export default function AutomationPage() {
  return <ServiceDetail page={page} />;
}
