import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Automation and software, shaped around your business";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Services", title: "Automation and software, shaped around your business" });
}
