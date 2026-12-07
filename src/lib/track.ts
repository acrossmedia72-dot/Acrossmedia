"use client";

/**
 * Conversion events — one call fires GA4 + Meta Pixel, and (for non-form events) the
 * Meta Conversions API via /api/event, using the same event_id so Meta de-duplicates.
 * Form submissions send their CAPI event from /api/lead (with hashed contact details).
 */
export type ConversionEvent = "lead_submit" | "whatsapp_click" | "call_click" | "booking";

const MAP: Record<ConversionEvent, { ga: string; meta: string; metaStandard: boolean }> = {
  lead_submit: { ga: "generate_lead", meta: "Lead", metaStandard: true },
  whatsapp_click: { ga: "whatsapp_click", meta: "Contact", metaStandard: true },
  call_click: { ga: "call_click", meta: "Contact", metaStandard: true },
  booking: { ga: "book_appointment", meta: "Schedule", metaStandard: true },
};

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function newEventId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export function track(event: ConversionEvent, params: Params = {}, opts: { eventId?: string; sendCapi?: boolean } = {}) {
  if (typeof window === "undefined") return;
  const eventId = opts.eventId ?? newEventId();
  const m = MAP[event];

  try {
    window.gtag?.("event", m.ga, { ...params, event_id: eventId });
  } catch {}
  try {
    window.fbq?.(m.metaStandard ? "track" : "trackCustom", m.meta, params, { eventID: eventId });
  } catch {}

  if (opts.sendCapi !== false && event !== "lead_submit") {
    const body = JSON.stringify({ event, eventId, url: window.location.href, params });
    try {
      if (navigator.sendBeacon) navigator.sendBeacon("/api/event", new Blob([body], { type: "application/json" }));
      else fetch("/api/event", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
    } catch {}
  }
  return eventId;
}
