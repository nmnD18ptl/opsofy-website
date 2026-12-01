import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Automate the repetitive work. Build the software you're missing.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Automation · Websites · Apps", title: "Automate the repetitive work. Build the software you're missing." });
}
