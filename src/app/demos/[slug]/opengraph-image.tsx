import { demos, getDemo } from "@/content/demos";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Automation demo";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return demos.map((demo) => ({ slug: demo.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const demo = getDemo(slug);
  return ogImage({ eyebrow: "Demo", title: demo?.title ?? "Automation demos" });
}
