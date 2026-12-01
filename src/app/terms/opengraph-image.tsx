import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Terms of Service";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Legal", title: "Terms of Service" });
}
