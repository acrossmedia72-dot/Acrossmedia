"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/**
 * Fires the lead conversion once on the thank-you page, using the event_id generated at submit
 * (the server already sent the matching Conversions API event, so Meta de-duplicates).
 * Refreshing or visiting the page directly does not fire again.
 */
export function ConversionFire() {
  useEffect(() => {
    let tries = 0;
    let timer = 0;
    const attempt = () => {
      let raw: string | null = null;
      try {
        raw = sessionStorage.getItem("am_lead");
      } catch {}
      if (!raw) return;
      // Wait (up to ~6s) for the lazily-loaded GA4 / Pixel tags to initialise.
      const tagsReady =
        (!process.env.NEXT_PUBLIC_GA4_ID || !!window.gtag) && (!process.env.NEXT_PUBLIC_META_PIXEL_ID || !!window.fbq);
      if (!tagsReady && tries++ < 20) {
        timer = window.setTimeout(attempt, 300);
        return;
      }
      try {
        const { eventId, type } = JSON.parse(raw) as { eventId: string; type: string };
        sessionStorage.removeItem("am_lead");
        track("lead_submit", { form_type: type }, { eventId, sendCapi: false });
      } catch {}
    };
    timer = window.setTimeout(attempt, 100);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
