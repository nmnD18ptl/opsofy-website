import type { Demo } from "@/content/types";

/** Scripted sample data: not a real client or real patients. */
export const appointmentReminders: Demo = {
  slug: "appointment-reminders",
  title: "Appointment booking + reminders",
  summary: "Customers book online, get confirmations and reminders on WhatsApp, and your front desk sees who's coming.",
  industries: ["healthcare", "services"],
  cols: 3,
  rows: 2,
  nodes: [
    { id: "booking", icon: "globe", label: "Booking page", col: 0, row: 0 },
    { id: "automation", icon: "workflow", label: "Automation", col: 1, row: 0, kind: "automation" },
    { id: "calendar", icon: "calendar", label: "Calendar", col: 2, row: 0 },
    { id: "whatsapp", icon: "chat", label: "WhatsApp", col: 1, row: 1 },
    { id: "desk", icon: "users", label: "Front desk", col: 2, row: 1 },
  ],
  edges: [
    { id: "book-auto", from: "booking", to: "automation" },
    { id: "auto-cal", from: "automation", to: "calendar" },
    { id: "auto-wa", from: "automation", to: "whatsapp" },
    { id: "wa-desk", from: "whatsapp", to: "desk" },
  ],
  steps: [
    {
      title: "A slot is booked online",
      caption: "The customer picks a free time on your booking page, at any hour, without calling.",
      nodes: ["booking"],
      edges: [],
      payload: { label: "New booking", lines: ["Service: General consultation", "Thursday, 10:30 am", "Name and phone captured"] },
    },
    {
      title: "Calendar is updated",
      caption: "The automation checks the slot is still free and adds it to the right person's calendar.",
      nodes: ["automation", "calendar"],
      edges: ["book-auto", "auto-cal"],
      payload: { label: "Calendar", lines: ["Thu 10:30 to 10:50: booked ✓", "Double-booking prevented"] },
    },
    {
      title: "Confirmation on WhatsApp",
      caption: "The customer immediately gets a confirmation with the time, address and how to reschedule.",
      nodes: ["whatsapp"],
      edges: ["auto-wa"],
      payload: { label: "WhatsApp message", lines: ["Your appointment is confirmed:", "Thu 10:30 am", "Reply R to reschedule"] },
    },
    {
      title: "Reminder the day before",
      caption: "24 hours before, a reminder goes out. The customer replies to confirm, and fewer people forget.",
      nodes: ["whatsapp"],
      edges: ["auto-wa"],
      payload: { label: "Reminder", lines: ["Reminder: tomorrow at 10:30 am", "Reply 1 to confirm, 2 to cancel", "Customer replied: 1 ✓"] },
    },
    {
      title: "Front desk sees the day's list",
      caption: "The front desk sees who has confirmed, and cancelled slots are freed for others to book.",
      nodes: ["desk"],
      edges: ["wa-desk"],
      payload: { label: "Today's list", lines: ["10:30 confirmed ✓", "11:00 cancelled: slot reopened", "11:30 awaiting reply"] },
    },
  ],
};
