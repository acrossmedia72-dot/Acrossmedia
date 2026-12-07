"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { track, type ConversionEvent } from "@/lib/track";

/** An <a> that fires a conversion event on click (WhatsApp, call, etc.). */
export function TrackedLink({
  event,
  location,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { event: ConversionEvent; location: string; children: ReactNode }) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        track(event, { location });
        rest.onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
