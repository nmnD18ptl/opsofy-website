import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "See how automation works, step by step";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Demos", title: "See how automation works, step by step" });
}
