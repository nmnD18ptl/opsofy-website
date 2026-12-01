/*
 * TODO: legal review
 * This is a TEMPLATE drafted from CLAUDE.md §12. It must be reviewed and adapted by a qualified
 * lawyer before launch (India DPDP Act 2023, GDPR/UK GDPR, Meta Platform Terms). Items marked
 * [TODO: ...] are business decisions or facts that must be filled in; do not guess them.
 * After review: fill every TODO, set `lastUpdated`, and set `reviewed: true`.
 */
import type { LegalDoc } from "@/content/types";
import { address, brand, domain, email, entity, weAre } from "@/content/legal/shared";

export const privacyPolicy: LegalDoc = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  metaDescription: `How ${brand} collects, uses, shares and protects personal data, and how you can exercise your rights.`,
  lastUpdated: "[TODO: date of publication]",
  reviewed: false,
  intro: [
    `This Privacy Policy explains how ${weAre} ("we", "us", "our"), collects, uses, shares and protects personal data when you visit our website (${domain}), contact us, message us on WhatsApp or work with us.`,
    "We aim to collect only what we need, use it only for the purposes described here, and keep it only as long as necessary.",
  ],
  sections: [
    {
      id: "who-we-are",
      heading: "1. Who we are",
      blocks: [
        { type: "p", text: `${brand} is a brand operated by ${entity}, a business registered in India. For the purposes of India's Digital Personal Data Protection Act, 2023 ("DPDP Act") we are the Data Fiduciary, and for the purposes of the EU/UK General Data Protection Regulation ("GDPR") we are the data controller, for the personal data described in this policy.` },
        { type: "ul", items: [`Legal entity: ${entity}`, `Registered address: ${address}`, `Email: ${email}`] },
        { type: "p", text: "When we build or run automations for a client, we may process personal data on that client's behalf (for example, their customers' order details). In that case the client decides how that data is used, and our handling of it is governed by our agreement with the client, not by this policy." },
      ],
    },
    {
      id: "data-we-collect",
      heading: "2. Personal data we collect",
      blocks: [
        { type: "p", text: "Information you give us:" },
        {
          type: "ul",
          items: [
            "Contact form: your name, email address, company name, phone/WhatsApp number (optional), the service you're interested in and your message.",
            "WhatsApp: your phone number, WhatsApp profile name, and the content of messages and files you send us.",
            "Email and calls: your contact details and anything you choose to tell us.",
            "Booking a call: your name, email, chosen time and any notes, collected through our scheduling tool [TODO: name the booking provider, e.g. Cal.com or Calendly].",
            "Clients: business contact, billing and project information needed to deliver our services.",
          ],
        },
        { type: "p", text: "Information collected automatically:" },
        {
          type: "ul",
          items: [
            "Technical data: our hosting provider records basic technical information such as IP address, browser type and the pages requested, to deliver and secure the website.",
            "Analytics (only with your consent): if you accept analytics cookies, we use Google Analytics and/or Microsoft Clarity to understand how visitors use the website, for example pages visited, time on page, device type, approximate location and clicks or scrolls.",
          ],
        },
        { type: "p", text: "We do not knowingly collect sensitive personal data (such as health, financial account or government ID details) through this website. Please don't send us such information unless we have specifically agreed how it will be handled." },
      ],
    },
    {
      id: "how-we-use",
      heading: "3. How we use personal data and our legal basis",
      blocks: [
        {
          type: "ul",
          items: [
            "To reply to your enquiry, arrange calls and send you information you asked for (your consent, and steps taken at your request before entering into a contract).",
            "To provide our services, manage projects, invoice and keep business records (performance of a contract and legal obligations, such as tax and accounting rules).",
            "To improve our website using analytics (your consent, which you can withdraw at any time).",
            "To keep our website and systems secure and prevent misuse (our legitimate interests, and legitimate uses permitted under the DPDP Act).",
            "To comply with legal obligations and respond to lawful requests from authorities.",
          ],
        },
        { type: "p", text: "We do not sell personal data. We do not use personal data for automated decision-making that has legal or similarly significant effects on you. We will only send you marketing messages if you have agreed to receive them, and you can opt out at any time." },
      ],
    },
    {
      id: "whatsapp-meta",
      heading: "4. WhatsApp and Meta",
      blocks: [
        { type: "p", text: "We use WhatsApp, including the WhatsApp Business Platform provided by Meta, to receive and reply to messages." },
        {
          type: "ul",
          items: [
            "When you message us on WhatsApp, Meta processes your messages and account information under its own terms and privacy policy. Please review WhatsApp's privacy policy for details.",
            "We only message you on WhatsApp after you have contacted us or explicitly opted in. You can opt out at any time by replying STOP or asking us to stop.",
            "Data we receive through Meta's platforms (such as your phone number, profile name and messages) is used only to communicate with you and provide the services you requested. We do not sell it or use it for advertising, and we handle it in line with Meta's platform terms.",
            "You can ask us to delete the data we hold about you at any time. See our [Data Deletion Instructions](/data-deletion).",
          ],
        },
      ],
    },
    {
      id: "cookies",
      heading: "5. Cookies and analytics",
      blocks: [
        { type: "p", text: "Our website works without optional cookies. We store your cookie choice in your browser's local storage so we don't ask again on every page." },
        { type: "p", text: "If we enable analytics, a banner asks for your consent first. Google Analytics and Microsoft Clarity are only loaded, and their cookies only set, after you click \"Accept\". If you click \"Reject\", they are not loaded. You can change your choice at any time using \"Cookie settings\" in the website footer." },
        { type: "p", text: "Analytics providers may process data on servers outside your country. Google and Microsoft describe how they use data in their own privacy policies." },
      ],
    },
    {
      id: "sharing",
      heading: "6. Who we share personal data with",
      blocks: [
        { type: "p", text: "We share personal data only with service providers who help us run our business and who are bound to protect it, and only as needed:" },
        {
          type: "ul",
          items: [
            "Website hosting: [TODO: hosting provider, e.g. Vercel]",
            "Contact form processing: [TODO: form service, e.g. Formspree or Web3Forms]",
            "Call scheduling: [TODO: booking provider]",
            "Email: [TODO: email provider]",
            "Messaging: WhatsApp / Meta",
            "Analytics (only with consent): Google Analytics, Microsoft Clarity",
            "Professional advisers such as accountants and lawyers, where necessary",
          ],
        },
        { type: "p", text: "We may also disclose personal data if required by law or a valid request from an authority, to protect our rights or the safety of others, or as part of a merger, acquisition or sale of business assets (in which case we will ensure your data remains protected)." },
      ],
    },
    {
      id: "transfers",
      heading: "7. International transfers",
      blocks: [
        { type: "p", text: "We are based in India and some of our service providers operate in other countries. Where personal data is transferred across borders, we take steps to ensure it is protected, for example by using providers that offer appropriate safeguards such as Standard Contractual Clauses where GDPR applies, and by complying with any restrictions on transfers under the DPDP Act." },
      ],
    },
    {
      id: "retention",
      heading: "8. How long we keep personal data",
      blocks: [
        {
          type: "ul",
          items: [
            "Enquiries that don't become projects: [TODO: confirm period, e.g. up to 24 months after our last contact], then deleted.",
            "Client and project records: for the duration of the engagement and afterwards as long as required by law (for example tax and accounting rules) [TODO: confirm period].",
            "WhatsApp conversations: [TODO: confirm period], unless you ask us to delete them sooner.",
            "Analytics data: according to the retention settings of the analytics tool [TODO: confirm, e.g. 14 months].",
          ],
        },
        { type: "p", text: "When data is no longer needed, we delete or anonymise it." },
      ],
    },
    {
      id: "security",
      heading: "9. Security",
      blocks: [
        { type: "p", text: "We follow privacy-by-design practices: we limit access to personal data to people who need it, use reputable service providers, use encrypted connections (HTTPS) and keep access credentials secure. No method of transmission or storage is completely secure, but we work to protect your data and will notify you and the relevant authorities of a personal data breach where the law requires." },
      ],
    },
    {
      id: "your-rights",
      heading: "10. Your rights",
      blocks: [
        { type: "p", text: "Depending on where you live, you have some or all of the following rights:" },
        {
          type: "ul",
          items: [
            "Access: ask what personal data we hold about you and how we use it.",
            "Correction: ask us to correct or complete inaccurate data.",
            "Erasure: ask us to delete your data (see our [Data Deletion Instructions](/data-deletion)).",
            "Withdraw consent: at any time, without affecting processing that happened before.",
            "Object or restrict: object to processing based on legitimate interests, or ask us to restrict processing (GDPR).",
            "Portability: receive your data in a commonly used format (GDPR).",
            "Grievance redressal and nomination: raise a grievance with us, and nominate someone to exercise your rights in case of death or incapacity (DPDP Act).",
            "Complaint: complain to a supervisory authority, such as the Data Protection Board of India or your local data protection authority in the EU/UK.",
          ],
        },
        { type: "p", text: `To exercise any of these rights, email us at ${email}. We may need to verify your identity. We will respond within [TODO: confirm, e.g. 30 days] or any shorter period required by law.` },
      ],
    },
    {
      id: "grievance-officer",
      heading: "11. Grievance Officer",
      blocks: [
        { type: "p", text: "In line with the DPDP Act, you can contact our Grievance Officer about any concern regarding your personal data:" },
        { type: "ul", items: ["Name: [TODO: name of Grievance Officer]", `Email: ${email}`, `Address: ${address}`] },
      ],
    },
    {
      id: "children",
      heading: "12. Children",
      blocks: [
        { type: "p", text: "Our website and services are intended for businesses and are not directed at children. We do not knowingly collect personal data from anyone under 18. If you believe a child has given us personal data, please contact us and we will delete it." },
      ],
    },
    {
      id: "changes",
      heading: "13. Changes to this policy",
      blocks: [
        { type: "p", text: "We may update this policy from time to time. The latest version will always be on this page with its \"Last updated\" date. If changes are significant, we will take reasonable steps to let you know." },
      ],
    },
    {
      id: "contact",
      heading: "14. Contact us",
      blocks: [
        { type: "p", text: `Questions about this policy or your personal data: email ${email}, or write to ${entity}, ${address}. You can also use our [contact page](/contact).` },
      ],
    },
  ],
};
