import type { Demo } from "@/content/types";
import { validateDemo } from "@/lib/demo";
import { appointmentReminders } from "@/content/demos/appointment-reminders";
import { leadToCrm } from "@/content/demos/lead-to-crm";
import { lowStockReorder } from "@/content/demos/low-stock-reorder";
import { whatsappOrdering } from "@/content/demos/whatsapp-ordering";

/** All demos, in display order. Add a file + an entry here to add a demo. */
export const demos: Demo[] = [whatsappOrdering, lowStockReorder, appointmentReminders, leadToCrm].map(validateDemo);

export function getDemo(slug: string): Demo | undefined {
  return demos.find((demo) => demo.slug === slug);
}

export { appointmentReminders, leadToCrm, lowStockReorder, whatsappOrdering };
