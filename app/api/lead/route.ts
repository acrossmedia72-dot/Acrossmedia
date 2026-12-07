import { NextResponse } from "next/server";
import { sendCapiEvent } from "@/lib/meta-capi";

export const runtime = "nodejs";

type Body = Record<string, unknown>;

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9][0-9\s-]{8,15}$/;

function validate(b: Body) {
  const type = b.type === "contact" ? "contact" : b.type === "audit" ? "audit" : null;
  if (!type) return { error: "Unknown form." };
  const lead = {
    type,
    name: str(b.name, 120),
    email: str(b.email, 200),
    whatsapp: str(b.whatsapp, 30),
    brand: str(b.brand, 160),
    handle: str(b.handle, 300),
    services: Array.isArray(b.services) ? b.services.map((s) => str(s, 60)).filter(Boolean).slice(0, 6) : [],
    budget: str(b.budget, 40),
    timeline: str(b.timeline, 40),
    goals: str(b.goals, 4000),
    source: str(b.source, 60),
    location: str(b.location, 60),
    pageUrl: str(b.pageUrl, 500),
    eventId: str(b.eventId, 80),
  };
  const missing: string[] = [];
  if (!lead.name) missing.push("name");
  if (!PHONE.test(lead.whatsapp)) missing.push("WhatsApp number");
  if (!lead.handle) missing.push(type === "audit" ? "Instagram handle or website" : "website or Instagram handle");
  if (!lead.budget) missing.push("budget");
  if (b.consent !== true) missing.push("consent");
  if (type === "contact") {
    if (!EMAIL.test(lead.email)) missing.push("email");
    if (!lead.brand) missing.push("brand");
    if (!lead.services.length) missing.push("service");
    if (lead.goals.length < 10) missing.push("goals");
  }
  if (missing.length) return { error: `Please check: ${missing.join(", ")}.` };
  return { lead };
}

function asText(lead: Record<string, unknown>) {
  return Object.entries(lead)
    .filter(([k, v]) => k !== "eventId" && v && (!Array.isArray(v) || v.length))
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : String(v)}`)
    .join("\n");
}

async function deliver(lead: Record<string, unknown>) {
  const webhook = process.env.LEAD_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL_TO;
  const tasks: Promise<boolean>[] = [];

  if (webhook) {
    tasks.push(
      fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...lead, submittedAt: new Date().toISOString() }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }
  if (resendKey && to) {
    const subject =
      lead.type === "audit" ? `Free audit request — ${lead.name} (${lead.handle})` : `New enquiry — ${lead.brand || lead.name}`;
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { authorization: `Bearer ${resendKey}`, "content-type": "application/json" },
        body: JSON.stringify({
          from: process.env.LEAD_EMAIL_FROM || "AcrossMedia Website <onboarding@resend.dev>",
          to: to.split(",").map((s) => s.trim()),
          reply_to: lead.email || undefined,
          subject,
          text: asText(lead),
        }),
      })
        .then((r) => r.ok)
        .catch(() => false),
    );
  }
  if (!tasks.length) return { configured: false, ok: false };
  const results = await Promise.all(tasks);
  return { configured: true, ok: results.some(Boolean) };
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot — pretend success for bots.
  if (str(body.company_url)) return NextResponse.json({ ok: true });

  const result = validate(body);
  if ("error" in result) return NextResponse.json({ error: result.error }, { status: 422 });
  const { lead } = result;

  const delivery = await deliver(lead);
  if (!delivery.configured) {
    if (process.env.NODE_ENV !== "production" || process.env.VERCEL_ENV === "preview") {
      console.info("[lead] (no delivery configured — logged only)\n" + asText(lead));
    } else {
      console.error("[lead] LEAD_WEBHOOK_URL / RESEND_API_KEY not configured — lead NOT delivered", lead.type);
      return NextResponse.json(
        { error: "Our form is temporarily unavailable. Please email us or message us on WhatsApp." },
        { status: 503 },
      );
    }
  } else if (!delivery.ok) {
    console.error("[lead] delivery failed", lead.type);
    return NextResponse.json({ error: "We couldn't send your details. Please try again or email us." }, { status: 502 });
  }

  // Server-side Lead event (deduplicated with the browser Pixel via the shared event_id).
  if (lead.eventId) {
    await sendCapiEvent({
      eventName: "Lead",
      eventId: lead.eventId,
      eventSourceUrl: lead.pageUrl || undefined,
      request: req,
      email: lead.email || undefined,
      phone: lead.whatsapp,
      firstName: lead.name,
      customData: { form: lead.type, budget: lead.budget, services: lead.services.join(", ") || undefined },
    });
  }

  return NextResponse.json({ ok: true });
}
