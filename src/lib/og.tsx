import { ImageResponse } from "next/og";
import { site } from "@/config/site";

/** Shared Open Graph image settings (1200×630, CLAUDE.md §10). */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const BRAND = "#2552eb";
const BRAND_DARK = "#172154";
const ACCENT = "#53f5dc";

/**
 * Branded share image: brand mark + name, eyebrow, page title.
 * Uses next/og's built-in font (brand fonts are woff2, which the renderer doesn't support).
 */
export function ogImage({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: `linear-gradient(135deg, ${BRAND_DARK} 0%, ${BRAND} 100%)`,
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="8" fill="white" />
            <path d="M10 21.5 16 10.5l6 11" fill="none" stroke={BRAND} strokeWidth="2" strokeLinecap="round" />
            <circle cx="10" cy="21.5" r="3" fill={ACCENT} />
            <circle cx="16" cy="10.5" r="3" fill={BRAND} />
            <circle cx="22" cy="21.5" r="3" fill={ACCENT} />
          </svg>
          <div style={{ fontSize: 40, fontWeight: 700 }}>{site.brandName}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {eyebrow && (
            <div style={{ fontSize: 30, color: ACCENT, textTransform: "uppercase", letterSpacing: 2 }}>{eyebrow}</div>
          )}
          <div style={{ fontSize: title.length > 60 ? 56 : 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
        </div>

        <div style={{ fontSize: 26, color: "#c7d2fe" }}>Process automation &amp; business software</div>
      </div>
    ),
    ogSize,
  );
}
