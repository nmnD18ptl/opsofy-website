import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Engineers who build automation for growing businesses";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "About us", title: "Engineers who build automation for growing businesses" });
}
