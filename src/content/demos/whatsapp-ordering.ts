import type { Demo } from "@/content/types";

/** Scripted sample data: not a real client or real figures. */
export const whatsappOrdering: Demo = {
  slug: "whatsapp-ordering",
  title: "WhatsApp ordering",
  summary: "A customer orders on WhatsApp. The invoice, stock update and owner alert happen on their own.",
  industries: ["hospitality", "hardware-retail"],
  cols: 3,
  rows: 2,
  nodes: [
    { id: "whatsapp", icon: "chat", label: "WhatsApp", col: 0, row: 0 },
    { id: "automation", icon: "workflow", label: "Automation", col: 1, row: 0, kind: "automation" },
    { id: "billing", icon: "fileText", label: "Billing", col: 2, row: 0 },
    { id: "inventory", icon: "box", label: "Inventory", col: 1, row: 1 },
    { id: "owner", icon: "bell", label: "Owner", col: 2, row: 1 },
  ],
  edges: [
    { id: "wa-auto", from: "whatsapp", to: "automation" },
    { id: "auto-bill", from: "automation", to: "billing" },
    { id: "auto-inv", from: "automation", to: "inventory" },
    { id: "inv-owner", from: "inventory", to: "owner" },
  ],
  steps: [
    {
      title: "Customer sends an order",
      caption: "A customer messages your WhatsApp Business number, just like they would today.",
      nodes: ["whatsapp"],
      edges: [],
      payload: { label: "WhatsApp message", lines: ["Hi! 2 × Veg Thali", "1 × Masala Chaas", "Deliver to: Flat 4B, 7:30 pm"] },
    },
    {
      title: "The order is understood",
      caption: "The automation reads the message, matches the items to your menu and checks they're available.",
      nodes: ["automation"],
      edges: ["wa-auto"],
      payload: { label: "Order detected", lines: ["Veg Thali × 2 ✓ in stock", "Masala Chaas × 1 ✓ in stock", "Delivery slot: 7:30 pm ✓"] },
    },
    {
      title: "Invoice created and sent",
      caption: "An invoice is created in your billing system and sent back to the customer on WhatsApp.",
      nodes: ["billing"],
      edges: ["auto-bill"],
      payload: { label: "Invoice INV-1042", lines: ["Veg Thali × 2      ₹ 480", "Masala Chaas × 1   ₹ 60", "Total              ₹ 540"] },
    },
    {
      title: "Stock is updated",
      caption: "Ingredients used are deducted from inventory automatically, with nothing retyped.",
      nodes: ["inventory"],
      edges: ["auto-inv"],
      payload: { label: "Inventory change", lines: ["Paneer: 3.0 kg → 2.6 kg", "Curd: 5.0 L → 4.7 L"] },
    },
    {
      title: "Owner is alerted",
      caption: "Paneer is now below its reorder level, so the owner gets a WhatsApp alert with a suggested reorder.",
      nodes: ["owner"],
      edges: ["inv-owner"],
      payload: { label: "Alert to owner", lines: ["⚠ Low stock: Paneer (2.6 kg)", "Reorder level: 3 kg", "Suggested order: 5 kg"] },
    },
  ],
};
