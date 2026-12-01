import type { Metadata } from "next";
import { dataDeletion } from "@/content/legal/data-deletion";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: dataDeletion.title,
  description: dataDeletion.metaDescription,
  path: "/data-deletion",
});

export default function DataDeletionPage() {
  return <LegalPage doc={dataDeletion} />;
}
