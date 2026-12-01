import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Built for businesses that run on orders, bookings and stock";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Industries", title: "Built for businesses that run on orders, bookings and stock" });
}
