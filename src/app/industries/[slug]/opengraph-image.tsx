import { getIndustry, industries } from "@/content/industries";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Industry automation";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  return ogImage({ eyebrow: industry?.name ?? "Industries", title: industry?.headline ?? "Industries we serve" });
}
