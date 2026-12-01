import type { Demo } from "@/content/types";

/** Scripted sample data: not a real client or real leads. */
export const leadToCrm: Demo = {
  slug: "lead-to-crm",
  title: "Website lead → CRM → follow-up",
  summary: "Every enquiry from your website lands in the CRM, gets a quick personal reply and is never forgotten.",
  industries: ["services", "manufacturing"],
  cols: 3,
  rows: 2,
  nodes: [
    { id: "form", icon: "globe", label: "Website form", col: 0, row: 0 },
    { id: "automation", icon: "workflow", label: "Automation", col: 1, row: 0, kind: "automation" },
    { id: "crm", icon: "users", label: "CRM", col: 2, row: 0 },
    { id: "email", icon: "mail", label: "Email", col: 1, row: 1 },
    { id: "sales", icon: "bell", label: "Sales team", col: 2, row: 1 },
  ],
  edges: [
    { id: "form-auto", from: "form", to: "automation" },
    { id: "auto-crm", from: "automation", to: "crm" },
    { id: "auto-email", from: "automation", to: "email" },
    { id: "crm-sales", from: "crm", to: "sales" },
  ],
  steps: [
    {
      title: "Visitor sends an enquiry",
      caption: "Someone fills in the contact form on your website.",
      nodes: ["form"],
      edges: [],
      payload: { label: "Form submission", lines: ["Company: sample trading co.", "Need: quote for 3 machines", "Budget: not sure yet"] },
    },
    {
      title: "Lead is cleaned and checked",
      caption: "The automation tidies the details, checks whether this contact already exists and tags the source.",
      nodes: ["automation"],
      edges: ["form-auto"],
      payload: { label: "Lead check", lines: ["Duplicate: no ✓", "Source: website / contact page", "Interest: quotation"] },
    },
    {
      title: "Contact created in the CRM",
      caption: "A new contact and deal are created in your CRM with everything the visitor told you.",
      nodes: ["crm"],
      edges: ["auto-crm"],
      payload: { label: "CRM", lines: ["New deal: Quote for 3 machines", "Stage: New enquiry", "Owner: assigned automatically"] },
    },
    {
      title: "Personal follow-up email",
      caption: "Within minutes, the lead gets a friendly reply that answers the basics and offers a call.",
      nodes: ["email"],
      edges: ["auto-email"],
      payload: { label: "Email sent", lines: ["Subject: Your quote request", "Thanks, here's what happens next…", "Book a call: link included"] },
    },
    {
      title: "Nobody falls through the cracks",
      caption: "If there's no reply in 3 days, a follow-up task is created for the sales person automatically.",
      nodes: ["sales"],
      edges: ["crm-sales"],
      payload: { label: "Task created", lines: ["Follow up: Quote for 3 machines", "Due: in 3 days if no reply", "Assigned to: sales"] },
    },
  ],
};
