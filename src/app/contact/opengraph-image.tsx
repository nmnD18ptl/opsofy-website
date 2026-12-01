import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Let's talk about your business";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Contact", title: "Let's talk about your business" });
}
