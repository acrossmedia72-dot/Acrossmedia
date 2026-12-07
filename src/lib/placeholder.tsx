import type { ReactNode } from "react";

/**
 * Placeholder system
 * ------------------
 * Any string containing a [BRACKETED] token is "unfilled" — real data you still need to supply.
 *
 * - Production (VERCEL_ENV=production, or `next build` locally): unfilled items/sections are HIDDEN.
 * - Preview deploys + local dev: they are SHOWN, with the bracketed parts highlighted in amber,
 *   so you can review the layout and see exactly what still needs real data.
 *
 * Override with NEXT_PUBLIC_SHOW_PLACEHOLDERS=true|false (resolved in next.config.ts).
 */
export const SHOW_PLACEHOLDERS = process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "true";

const TOKEN = /\[[^\]\n]+\]/;
const TOKEN_GLOBAL = /(\[[^\]\n]+\])/g;

/** True when the value (deeply) contains no [BRACKETED] tokens and no empty required strings. */
export function isFilled(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0 && !TOKEN.test(value);
  if (Array.isArray(value)) return value.every(isFilled);
  if (typeof value === "object") return Object.values(value as Record<string, unknown>).every(isFilled);
  return true;
}

/** Items that may be rendered: everything in preview, only fully-filled items in production. */
export function visible<T>(items: readonly T[]): T[] {
  return SHOW_PLACEHOLDERS ? [...items] : items.filter(isFilled);
}

/** A single value that may be rendered (or undefined if it is unfilled in production). */
export function maybe<T>(value: T): T | undefined {
  return SHOW_PLACEHOLDERS || isFilled(value) ? value : undefined;
}

/** Can this value be shown right now? */
export function canShow(value: unknown): boolean {
  return SHOW_PLACEHOLDERS || isFilled(value);
}

/** Renders text, highlighting [BRACKETED] tokens in preview mode. */
export function Ph({ children }: { children: string }): ReactNode {
  if (!SHOW_PLACEHOLDERS || !TOKEN.test(children)) return children;
  return children.split(TOKEN_GLOBAL).map((part, i) =>
    TOKEN.test(part) ? (
      <mark key={i} className="ph" title="Placeholder — replace with real data">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}

/** A visible frame for placeholder media (preview only). */
export function PhBox({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`ph-box ${className}`} role="img" aria-label={`Placeholder: ${label}`}>
      <span>{label}</span>
    </div>
  );
}
