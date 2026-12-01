import type { Industry } from "@/content/types";

export const hospitality: Industry = {
  slug: "hospitality",
  icon: "utensils",
  name: "Hospitality",
  audience: "Restaurants, cafes, cloud kitchens and hotels",
  summary:
    "Take orders and reservations directly, connect delivery platforms to your POS and know your numbers at the end of each day.",
  examples: [
    "Direct WhatsApp and web ordering",
    "Delivery-platform orders in one place",
    "Daily sales and stock summary for the owner",
  ],
  headline: "More direct orders, less chaos at the counter",
  intro:
    "Restaurants, cafes, cloud kitchens and hotels handle orders from many channels, tight margins and constant stock movement. Our lead has spent around three years building restaurant POS and integration software, so this is familiar ground for us.",
  painPoints: [
    { icon: "inbox", title: "Orders from everywhere", description: "Phone, WhatsApp, delivery apps and walk-ins, all managed separately." },
    { icon: "receipt", title: "Commission on every order", description: "Even loyal regulars order through platforms that take a cut." },
    { icon: "box", title: "Stock and wastage", description: "Ingredients run out or go to waste because tracking is manual." },
    { icon: "chart", title: "Numbers only at month end", description: "Sales, costs and margins only become clear when the accountant asks." },
  ],
  automations: [
    { title: "WhatsApp ordering", description: "Customers order on WhatsApp. The order is read, billed and sent to the kitchen." },
    { title: "Delivery-platform integration", description: "Orders from delivery platforms flow into your POS and kitchen without re-entry." },
    { title: "Stock deduction and alerts", description: "Ingredients are deducted as dishes sell, and you're alerted before something runs out." },
    { title: "End-of-day report", description: "Sales by channel, top items and stock warnings sent to the owner every night." },
  ],
  builds: [
    { title: "Direct ordering website and app", description: "Your own ordering channel, so regulars can order without platform commission." },
    { title: "Table reservation system", description: "Online reservations with confirmations, reminders and a simple host view." },
    { title: "POS and kitchen integrations", description: "Connect your POS, kitchen display and accounting so data flows on its own." },
  ],
};
