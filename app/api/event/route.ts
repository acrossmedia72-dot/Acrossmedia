import { NextResponse } from "next/server";
import { sendCapiEvent } from "@/lib/meta-capi";

export const runtime = "nodejs";

const META_NAME: Record<string, string> = {
  whatsapp_click: "Contact",
  call_click: "Contact",
  booking: "Schedule",
};

/** Server-side (Conversions API) mirror of browser click/booking events. */
export async function POST(req: Request) {
  let body: { event?: string; eventId?: string; url?: string; params?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const eventName = body.event ? META_NAME[body.event] : undefined;
  if (!eventName || !body.eventId || body.eventId.length > 80) return NextResponse.json({ ok: false }, { status: 400 });

  await sendCapiEvent({
    eventName,
    eventId: body.eventId,
    eventSourceUrl: typeof body.url === "string" ? body.url.slice(0, 500) : undefined,
    request: req,
    customData: { trigger: body.event, location: String(body.params?.location ?? "").slice(0, 60) || undefined },
  });
  return NextResponse.json({ ok: true });
}
