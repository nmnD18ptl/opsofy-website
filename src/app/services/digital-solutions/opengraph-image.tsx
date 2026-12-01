import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Websites, apps and business software built around how you work";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Digital solutions", title: "Websites, apps and business software built around how you work" });
}
