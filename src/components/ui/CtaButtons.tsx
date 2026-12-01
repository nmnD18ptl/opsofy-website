import { ButtonLink } from "@/components/ui/ButtonLink";
import { CalendarIcon, ChatIcon } from "@/components/ui/icons";
import { bookingHref, CONTACT_FALLBACK, whatsappHref } from "@/lib/links";

type Size = "sm" | "md" | "lg";

/** Primary CTA. Falls back to /contact until site.bookingUrl is set. */
export function BookCallButton({ size = "md", className = "", label = "Book a free 30-min call" }: { size?: Size; className?: string; label?: string }) {
  return (
    <ButtonLink href={bookingHref() ?? CONTACT_FALLBACK} size={size} className={className}>
      <CalendarIcon />
      {label}
    </ButtonLink>
  );
}

/** WhatsApp CTA. Falls back to /contact until site.whatsappNumber is set. */
export function WhatsAppButton({ size = "md", className = "", label = "Chat on WhatsApp", message }: { size?: Size; className?: string; label?: string; message?: string }) {
  return (
    <ButtonLink href={whatsappHref(message) ?? CONTACT_FALLBACK} variant="whatsapp" size={size} className={className}>
      <ChatIcon />
      {label}
    </ButtonLink>
  );
}

/** The pair of primary CTAs used across the site. */
export function PrimaryCtas({ size = "lg", className = "" }: { size?: Size; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <BookCallButton size={size} />
      <WhatsAppButton size={size} />
    </div>
  );
}
