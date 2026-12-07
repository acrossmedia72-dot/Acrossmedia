import "server-only";
import { createHash } from "node:crypto";

const GRAPH_VERSION = "v21.0";

const sha256 = (v: string) => createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

function normalisePhone(phone: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`; // assume India when no country code
  return digits;
}

function cookie(header: string | null, name: string) {
  return header?.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1];
}

/** Sends a server-side event to the Meta Conversions API. No-op if not configured. */
export async function sendCapiEvent(opts: {
  eventName: string;
  eventId: string;
  eventSourceUrl?: string;
  request: Request;
  email?: string;
  phone?: string;
  firstName?: string;
  customData?: Record<string, unknown>;
}) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  if (!pixelId || !token) return { skipped: true as const };

  const h = opts.request.headers;
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || undefined;
  const cookies = h.get("cookie");

  const user_data: Record<string, unknown> = {
    client_ip_address: ip,
    client_user_agent: h.get("user-agent") ?? undefined,
    fbp: cookie(cookies, "_fbp"),
    fbc: cookie(cookies, "_fbc"),
  };
  if (opts.email) user_data.em = [sha256(opts.email)];
  if (opts.phone) user_data.ph = [sha256(normalisePhone(opts.phone))];
  if (opts.firstName) user_data.fn = [sha256(opts.firstName.split(" ")[0] ?? "")];
  user_data.country = [sha256("in")];

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: opts.eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: opts.eventId,
        action_source: "website",
        event_source_url: opts.eventSourceUrl,
        user_data,
        custom_data: opts.customData,
      },
    ],
  };
  if (process.env.META_CAPI_TEST_EVENT_CODE) payload.test_event_code = process.env.META_CAPI_TEST_EVENT_CODE;

  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events?access_token=${encodeURIComponent(token)}`,
      { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) },
    );
    if (!res.ok) console.error("Meta CAPI error", res.status, await res.text());
    return { ok: res.ok };
  } catch (err) {
    console.error("Meta CAPI request failed", err);
    return { ok: false };
  }
}
