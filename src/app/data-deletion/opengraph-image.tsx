import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Data Deletion Instructions";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Legal", title: "Data Deletion Instructions" });
}
