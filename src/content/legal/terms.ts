/*
 * TODO: legal review
 * This is a TEMPLATE drafted from CLAUDE.md §12. It must be reviewed and adapted by a qualified
 * lawyer before launch. Items marked [TODO: ...] are business decisions or facts that must be
 * filled in; do not guess them. After review: fill every TODO, set `lastUpdated`, and set `reviewed: true`.
 */
import type { LegalDoc } from "@/content/types";
import { address, brand, domain, email, entity, weAre } from "@/content/legal/shared";

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms of Service",
  metaDescription: `The terms that apply when you use the ${brand} website and our services.`,
  lastUpdated: "[TODO: date of publication]",
  reviewed: false,
  intro: [
    `These Terms of Service ("Terms") apply to your use of the website ${domain} and to enquiries about our services. The website is operated by ${weAre} ("we", "us", "our"). By using the website you agree to these Terms. If you don't agree, please don't use the website.`,
  ],
  sections: [
    {
      id: "about-us",
      heading: "1. About us",
      blocks: [
        { type: "p", text: `${brand} is a brand of ${entity}, a business registered in India, with its registered address at ${address}. You can contact us at ${email}.` },
      ],
    },
    {
      id: "use-of-website",
      heading: "2. Using our website",
      blocks: [
        { type: "p", text: "You may use the website for lawful purposes only. You agree not to:" },
        {
          type: "ul",
          items: [
            "use the website in a way that breaks any law or regulation;",
            "attempt to gain unauthorised access to the website, its servers or connected systems;",
            "introduce viruses or other harmful code, or overload or disrupt the website;",
            "copy, scrape or reuse the website's content for commercial purposes without our written permission;",
            "submit false information or impersonate anyone through our forms or messaging channels.",
          ],
        },
        { type: "p", text: "We may change, suspend or withdraw any part of the website at any time without notice." },
      ],
    },
    {
      id: "demos-and-information",
      heading: "3. Demos and website information",
      blocks: [
        { type: "p", text: "The demos on this website are scripted illustrations using sample data. They show the kind of workflows we can build. They are not client projects and do not represent results achieved for any particular business." },
        { type: "p", text: "Information on the website is provided for general information only. It is not professional, legal, financial or tax advice, and it doesn't create any contract or commitment. We try to keep it accurate and up to date but don't guarantee that it is complete or error-free." },
      ],
    },
    {
      id: "services",
      heading: "4. Our services and proposals",
      blocks: [
        { type: "p", text: "Contacting us, booking a call or receiving a proposal does not create a contract. A contract for services is formed only when both parties accept a written proposal or agreement." },
        { type: "p", text: "The scope, price, timeline, payment terms, warranties, support and other project-specific terms are set out in that proposal or agreement. If anything in a signed proposal or agreement conflicts with these Terms, the proposal or agreement prevails for that project." },
        { type: "p", text: "Unless the proposal says otherwise, ownership of the custom code and deliverables we create specifically for you passes to you once the project fees have been paid in full. Third-party software, libraries and services remain subject to their own licences. [TODO: lawyer to confirm ownership and licence wording]" },
      ],
    },
    {
      id: "third-party-services",
      heading: "5. Third-party services",
      blocks: [
        { type: "p", text: "Our website and services may use or link to third-party services, such as WhatsApp (Meta), scheduling tools, hosting providers, payment providers and the software we integrate with. Your use of those services is subject to their own terms and privacy policies. We are not responsible for third-party services, websites or content that we don't control." },
      ],
    },
    {
      id: "intellectual-property",
      heading: "6. Intellectual property",
      blocks: [
        { type: "p", text: `The website, including its text, design, graphics, illustrations, demos and code, is owned by or licensed to ${entity} and is protected by intellectual property laws. You may view and print pages for your own reference. Any other use requires our written permission. "${brand}" and our logo are our brand identifiers and may not be used without permission.` },
      ],
    },
    {
      id: "privacy",
      heading: "7. Privacy",
      blocks: [
        { type: "p", text: "Our [Privacy Policy](/privacy-policy) explains how we handle personal data. You can ask us to delete your data by following our [Data Deletion Instructions](/data-deletion)." },
      ],
    },
    {
      id: "liability",
      heading: "8. Disclaimers and limitation of liability",
      blocks: [
        { type: "p", text: "The website is provided \"as is\" and \"as available\". To the fullest extent permitted by law, we exclude all warranties about the website, express or implied." },
        { type: "p", text: "To the fullest extent permitted by law, we are not liable for any indirect, incidental, special or consequential loss, or for loss of profit, revenue, data or goodwill, arising from your use of, or inability to use, the website. [TODO: lawyer to confirm liability cap and wording, including for services]" },
        { type: "p", text: "Nothing in these Terms limits liability that cannot be limited under applicable law, including liability for fraud or for death or personal injury caused by negligence." },
      ],
    },
    {
      id: "indemnity",
      heading: "9. Indemnity",
      blocks: [
        { type: "p", text: "You agree to indemnify us against claims, losses and costs arising from your breach of these Terms or your misuse of the website, to the extent permitted by law." },
      ],
    },
    {
      id: "changes",
      heading: "10. Changes to these Terms",
      blocks: [
        { type: "p", text: "We may update these Terms from time to time. The latest version will always be on this page with its \"Last updated\" date. Continuing to use the website after changes means you accept the updated Terms." },
      ],
    },
    {
      id: "governing-law",
      heading: "11. Governing law and disputes",
      blocks: [
        { type: "p", text: "These Terms are governed by the laws of India. Subject to any mandatory consumer-protection rights you have where you live, the courts at [TODO: city, e.g. the city of the registered office], India, have exclusive jurisdiction over any dispute arising from these Terms or your use of the website." },
        { type: "p", text: "Before starting formal proceedings, we both agree to try to resolve any dispute informally by contacting each other in writing." },
      ],
    },
    {
      id: "contact",
      heading: "12. Contact us",
      blocks: [
        { type: "p", text: `Questions about these Terms: email ${email}, or write to ${entity}, ${address}.` },
      ],
    },
  ],
};
