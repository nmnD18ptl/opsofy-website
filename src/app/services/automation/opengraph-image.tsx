import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Let software do the repetitive work";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Process automation", title: "Let software do the repetitive work" });
}
