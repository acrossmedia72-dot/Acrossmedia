"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { newEventId } from "@/lib/track";

export type LeadPayload = Record<string, string | string[] | boolean | undefined> & { type: "audit" | "contact" };

export const PHONE_PATTERN = "^\\+?[0-9][0-9\\s\\-]{8,15}$";

export async function submitLead(payload: LeadPayload): Promise<{ ok: true; eventId: string } | { ok: false; error: string }> {
  const eventId = newEventId();
  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...payload, eventId, pageUrl: window.location.href }),
    });
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    if (!res.ok) return { ok: false, error: data.error ?? "Something went wrong. Please try again." };
    try {
      sessionStorage.setItem("am_lead", JSON.stringify({ eventId, type: payload.type, at: Date.now() }));
    } catch {}
    return { ok: true, eventId };
  } catch {
    return { ok: false, error: "We couldn't reach our server. Check your connection and try again." };
  }
}

export function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-white">
        {label}
        {required && <span className="text-sky" aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-xs text-mute-2">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-red-300" role="alert">{error}</p>}
    </div>
  );
}

export function Consent({ id, error }: { id: string; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer gap-3 text-sm leading-relaxed text-mute">
        <input
          id={id}
          name="consent"
          type="checkbox"
          required
          aria-invalid={!!error || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-4 w-4 shrink-0 accent-[#1E4FD8]"
        />
        <span>
          I agree to AcrossMedia using these details to reply to my enquiry by email, phone or WhatsApp, as described in the{" "}
          <Link href="/privacy" className="text-sky underline underline-offset-2" target="_blank">
            Privacy Policy
          </Link>
          . I can withdraw consent at any time.
        </span>
      </label>
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-red-300" role="alert">{error}</p>}
    </div>
  );
}

/** Hidden honeypot field to catch bots. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input type="text" name="company_url" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Collects simple validation errors from native constraint validation. */
export function collectErrors(form: HTMLFormElement, messages: Record<string, string>) {
  const errors: Record<string, string> = {};
  for (const el of Array.from(form.elements) as HTMLInputElement[]) {
    if (!el.name || el.willValidate === false) continue;
    if (!el.checkValidity() && !errors[el.name]) errors[el.name] = messages[el.name] ?? "Please check this field.";
  }
  return errors;
}

export const promise = "We reply within 1 working day — usually under an hour on WhatsApp.";
