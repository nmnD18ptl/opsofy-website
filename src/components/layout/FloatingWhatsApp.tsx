import { ChatIcon } from "@/components/ui/icons";
import { CONTACT_FALLBACK, whatsappHref } from "@/lib/links";

/** Always-visible WhatsApp shortcut (bottom-right). Falls back to /contact until the number is set. */
export function FloatingWhatsApp() {
  const href = whatsappHref() ?? CONTACT_FALLBACK;
  const external = href !== CONTACT_FALLBACK;
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-ink shadow-lg ring-1 ring-black/5 transition-transform hover:scale-105 hover:bg-whatsapp-hover motion-reduce:transition-none motion-reduce:hover:scale-100 sm:right-6 sm:bottom-6"
    >
      <ChatIcon width={28} height={28} />
    </a>
  );
}
