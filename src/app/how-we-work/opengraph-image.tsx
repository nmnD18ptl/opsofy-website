import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "A simple process with no surprises";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "How we work", title: "A simple process with no surprises" });
}
