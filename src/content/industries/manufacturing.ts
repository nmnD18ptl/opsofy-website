import type { Industry } from "@/content/types";

export const manufacturing: Industry = {
  slug: "manufacturing",
  icon: "factory",
  name: "Manufacturing",
  audience: "SMEs, job shops and machine builders",
  summary:
    "Connect enquiries, quotes, job cards, stock and dispatch so the shop floor and the office work from the same information.",
  examples: [
    "Enquiry to quotation without retyping",
    "Low-stock alerts and draft purchase orders",
    "Job status updates sent to customers automatically",
  ],
  headline: "Less paperwork between the enquiry and the dispatch",
  intro:
    "Job shops and small manufacturers run on quotations, job cards, purchase orders and follow-up calls. We connect those steps so information is entered once and everyone, from the office to the shop floor, sees the same status.",
  painPoints: [
    { icon: "keyboard", title: "Quotes built by hand", description: "Every enquiry means copying specs, rates and terms into a new quotation." },
    { icon: "inbox", title: "Status calls all day", description: "Customers call to ask where their order is because nobody told them." },
    { icon: "box", title: "Stock surprises", description: "Raw material runs out mid-job because nobody noticed it getting low." },
    { icon: "puzzle", title: "Spreadsheets everywhere", description: "Production, purchase and accounts each keep their own version of the truth." },
  ],
  automations: [
    { title: "Enquiry to quotation", description: "Enquiries from email, WhatsApp or your website are captured and turned into a draft quotation from your rate sheet." },
    { title: "Job status updates", description: "When a job moves to the next stage, the customer gets an automatic update on WhatsApp or email." },
    { title: "Low-stock reordering", description: "Raw material below its minimum level triggers a draft purchase order for your approval." },
    { title: "Daily production summary", description: "A short report of jobs completed, pending and delayed reaches the owner every evening." },
  ],
  builds: [
    { title: "Job tracking app", description: "A simple shop-floor app to move jobs through stages from a phone or tablet." },
    { title: "Customer portal", description: "Let customers check order status and download documents themselves." },
    { title: "Inventory and purchase system", description: "Track raw material, consumables and purchase orders in one place." },
  ],
};
