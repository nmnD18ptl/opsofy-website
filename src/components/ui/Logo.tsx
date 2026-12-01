import Link from "next/link";
import { site } from "@/config/site";

/**
 * Placeholder logo: a simple "connected nodes" mark + the brand name from config.
 * TODO: replace with the final logo once the brand name is confirmed.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 rounded-md ${className}`} aria-label={`${site.brandName} home`}>
      <svg viewBox="0 0 32 32" width={32} height={32} aria-hidden="true" focusable="false">
        <rect width="32" height="32" rx="8" className="fill-brand-600" />
        <path d="M10 21.5 16 10.5l6 11" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round" />
        <circle cx="10" cy="21.5" r="3" className="fill-accent-300" />
        <circle cx="16" cy="10.5" r="3" fill="white" />
        <circle cx="22" cy="21.5" r="3" className="fill-accent-300" />
      </svg>
      <span className="font-display text-xl font-bold tracking-tight text-ink">{site.brandName}</span>
    </Link>
  );
}
