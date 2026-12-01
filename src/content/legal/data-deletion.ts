/*
 * TODO: legal review
 * This is a TEMPLATE drafted from CLAUDE.md §12 to meet Meta's "Data Deletion Instructions URL"
 * requirement. It must be reviewed by a qualified lawyer before launch. Items marked [TODO: ...]
 * must be filled in; do not guess them. After review: fill every TODO, set `lastUpdated`, and set `reviewed: true`.
 *
 * If a Meta app later uses Facebook Login or similar, consider adding a Data Deletion Callback URL
 * (an API endpoint) in addition to these instructions.
 */
import type { LegalDoc } from "@/content/types";
import { address, brand, email, entity, weAre, whatsapp } from "@/content/legal/shared";

export const dataDeletion: LegalDoc = {
  slug: "data-deletion",
  title: "Data Deletion Instructions",
  metaDescription: `How to ask ${brand} to delete the personal data we hold about you, including data received through WhatsApp and Meta platforms.`,
  lastUpdated: "[TODO: date of publication]",
  reviewed: false,
  intro: [
    `You can ask ${weAre}, to delete the personal data we hold about you at any time. This includes data you gave us through our website, by email, or through WhatsApp and other Meta platforms. This page explains how.`,
  ],
  sections: [
    {
      id: "how-to-request",
      heading: "1. How to request deletion",
      blocks: [
        { type: "p", text: "Use any one of these options:" },
        {
          type: "ol",
          items: [
            `Email: send an email to ${email} with the subject "Data deletion request".`,
            `WhatsApp: send the message "DELETE MY DATA" to our WhatsApp number ${whatsapp} from the number you used to contact us.`,
            "Contact form: use our [contact page](/contact), choose any topic and write \"Data deletion request\" in the message.",
          ],
        },
        { type: "p", text: "In your request, please include:" },
        {
          type: "ul",
          items: [
            "your name;",
            "the email address and/or phone number you used to contact us, so we can find your data;",
            "optionally, which data you want deleted (if you don't say, we'll delete everything we're allowed to).",
          ],
        },
      ],
    },
    {
      id: "what-happens-next",
      heading: "2. What happens next",
      blocks: [
        {
          type: "ol",
          items: [
            "We confirm that we've received your request.",
            "We may ask you to verify your identity, for example by replying from the same email address or phone number, so we don't delete someone else's data.",
            "We delete your personal data from our systems and ask our service providers to do the same where they hold it on our behalf.",
            "We confirm by email or WhatsApp once deletion is complete.",
          ],
        },
        { type: "p", text: "We complete deletion requests within [TODO: confirm, e.g. 30 days] of verifying your identity, or sooner if required by law." },
      ],
    },
    {
      id: "what-we-delete",
      heading: "3. What we delete",
      blocks: [
        {
          type: "ul",
          items: [
            "Enquiries and messages you sent through our website contact form.",
            "WhatsApp conversations and related data we received through the WhatsApp Business Platform (such as your phone number, profile name and messages).",
            "Your contact details and notes in our email, CRM and scheduling tools.",
            "Any other personal data we hold about you that we aren't legally required to keep.",
          ],
        },
      ],
    },
    {
      id: "what-we-may-keep",
      heading: "4. What we may need to keep",
      blocks: [
        { type: "p", text: "We may keep limited information where the law requires it or where it's needed to establish or defend legal claims, for example invoices and payment records we must keep under tax and accounting rules. We keep this information only for the required period, don't use it for anything else, and delete it afterwards." },
        { type: "p", text: "We may also keep a short record that you asked for deletion, so we don't contact you again." },
      ],
    },
    {
      id: "meta-platforms",
      heading: "5. Data from WhatsApp and Meta platforms",
      blocks: [
        { type: "p", text: "Deleting a chat in your own WhatsApp app removes it from your device only. It does not delete the messages we received. To have us delete them, please send a request as described above." },
        { type: "p", text: "Meta (WhatsApp) holds its own copy of your account data under its own policies. To manage data held by Meta, use the privacy settings in the WhatsApp app or see WhatsApp's privacy policy." },
      ],
    },
    {
      id: "contact",
      heading: "6. Questions",
      blocks: [
        { type: "p", text: `If you have questions about deletion or your data, email ${email} or write to ${entity}, ${address}. More details are in our [Privacy Policy](/privacy-policy).` },
      ],
    },
  ],
};
