import type { Demo } from "@/content/types";

/** Scripted sample data: not a real client or real figures. */
export const lowStockReorder: Demo = {
  slug: "low-stock-reorder",
  title: "Low-stock alert + auto purchase order",
  summary: "When stock runs low, a purchase order is drafted, approved on WhatsApp and emailed to the supplier.",
  industries: ["manufacturing", "hardware-retail"],
  cols: 3,
  rows: 2,
  nodes: [
    { id: "billing", icon: "fileText", label: "Billing", col: 0, row: 0 },
    { id: "inventory", icon: "box", label: "Inventory", col: 1, row: 0 },
    { id: "automation", icon: "workflow", label: "Automation", col: 2, row: 0, kind: "automation" },
    { id: "supplier", icon: "truck", label: "Supplier", col: 1, row: 1 },
    { id: "owner", icon: "chat", label: "Owner", col: 2, row: 1 },
  ],
  edges: [
    { id: "bill-inv", from: "billing", to: "inventory" },
    { id: "inv-auto", from: "inventory", to: "automation" },
    { id: "auto-owner", from: "automation", to: "owner" },
    { id: "owner-supplier", from: "owner", to: "supplier" },
  ],
  steps: [
    {
      title: "A sale is recorded",
      caption: "A counter sale is billed as usual. Nothing changes for your staff.",
      nodes: ["billing"],
      edges: [],
      payload: { label: "Sale", lines: ["M10 anchor bolts × 400", "Customer: walk-in contractor"] },
    },
    {
      title: "Stock drops below the reorder level",
      caption: "Inventory is updated automatically, and the item falls below the minimum level you set.",
      nodes: ["inventory"],
      edges: ["bill-inv"],
      payload: { label: "Stock check", lines: ["M10 anchor bolts: 1,000 → 600", "Reorder level: 750", "Status: below minimum"] },
    },
    {
      title: "A purchase order is drafted",
      caption: "The automation picks the usual supplier, the usual quantity and last price, and drafts a purchase order.",
      nodes: ["automation"],
      edges: ["inv-auto"],
      payload: { label: "Draft PO-0318", lines: ["Supplier: your preferred supplier", "M10 anchor bolts × 2,000", "Based on last order price"] },
    },
    {
      title: "Owner approves on WhatsApp",
      caption: "The owner gets the draft on WhatsApp and approves it with one tap. No need to open a laptop.",
      nodes: ["owner"],
      edges: ["auto-owner"],
      payload: { label: "WhatsApp to owner", lines: ["PO-0318 ready: M10 bolts × 2,000", "Reply 1 to approve, 2 to edit", "Owner replied: 1 ✓"] },
    },
    {
      title: "PO is sent to the supplier",
      caption: "The approved purchase order is emailed to the supplier and logged so you can track delivery.",
      nodes: ["supplier"],
      edges: ["owner-supplier"],
      payload: { label: "Email sent", lines: ["To: supplier", "Subject: Purchase order PO-0318", "Attachment: PO-0318.pdf"] },
    },
  ],
};
