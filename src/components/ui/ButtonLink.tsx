import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { isExternal } from "@/lib/links";

export type ButtonVariant = "primary" | "secondary" | "whatsapp" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-600 text-white shadow-sm hover:bg-brand-700",
  secondary: "border border-line bg-white text-ink shadow-sm hover:border-brand-300 hover:bg-brand-50",
  whatsapp: "bg-whatsapp text-ink shadow-sm hover:bg-whatsapp-hover",
  ghost: "text-ink hover:bg-surface",
  inverse: "bg-white text-brand-700 shadow-sm hover:bg-brand-50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

type Props = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  variant?: ButtonVariant;
  size?: Size;
  children: ReactNode;
};

/** Link styled as a button. External http(s) links open in a new tab. */
export function ButtonLink({ href, variant = "primary", size = "md", className = "", children, ...rest }: Props) {
  const classes = `inline-flex items-center justify-center rounded-lg font-semibold whitespace-nowrap transition-colors ${variants[variant]} ${sizes[size]} ${className}`;

  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
