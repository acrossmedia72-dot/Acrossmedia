"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { budgets } from "@/data/content";
import { ArrowRight } from "../Icons";
import { Field, Consent, Honeypot, PHONE_PATTERN, collectErrors, submitLead, promise } from "./shared";

const messages: Record<string, string> = {
  name: "Please tell us your name.",
  whatsapp: "Please enter a valid WhatsApp number, e.g. 98765 43210.",
  handle: "Please add your Instagram handle or website.",
  budget: "Please choose a monthly budget.",
  consent: "Please tick the box so we can contact you.",
};

/** Short Free Audit form: Name, WhatsApp, Instagram/website, Monthly budget. */
export function AuditForm({ location }: { location: string }) {
  const router = useRouter();
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = collectErrors(form, messages);
    setErrors(errs);
    if (Object.keys(errs).length) {
      (form.querySelector(`[name="${Object.keys(errs)[0]}"]`) as HTMLElement | null)?.focus();
      return;
    }
    const fd = new FormData(form);
    setStatus("sending");
    const res = await submitLead({
      type: "audit",
      location,
      name: String(fd.get("name") ?? ""),
      whatsapp: String(fd.get("whatsapp") ?? ""),
      handle: String(fd.get("handle") ?? ""),
      budget: String(fd.get("budget") ?? ""),
      consent: fd.get("consent") === "on",
      company_url: String(fd.get("company_url") ?? ""),
    });
    if (res.ok) {
      router.push("/thank-you?type=audit");
    } else {
      setStatus("error");
      setServerError(res.error);
    }
  }

  const id = (n: string) => `${uid}-${n}`;
  const err = (n: string) => ({
    "aria-invalid": !!errors[n] || undefined,
    "aria-describedby": errors[n] ? `${id(n)}-error` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="relative space-y-5" aria-label="Free audit request">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label="Your name" required error={errors.name}>
          <input id={id("name")} name="name" required autoComplete="name" className="field" {...err("name")} />
        </Field>
        <Field id={id("whatsapp")} label="WhatsApp number" required error={errors.whatsapp}>
          <input
            id={id("whatsapp")}
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            pattern={PHONE_PATTERN}
            autoComplete="tel"
            placeholder="+91 98765 43210"
            className="field"
            {...err("whatsapp")}
          />
        </Field>
        <Field id={id("handle")} label="Instagram handle or website" required error={errors.handle}>
          <input id={id("handle")} name="handle" required placeholder="@yourbrand or yourbrand.com" className="field" {...err("handle")} />
        </Field>
        <Field id={id("budget")} label="Monthly marketing budget" required error={errors.budget}>
          <select id={id("budget")} name="budget" required defaultValue="" className="field" {...err("budget")}>
            <option value="" disabled>Choose a range</option>
            {budgets.map((b) => (
              <option key={b} value={b}>{b} / month</option>
            ))}
          </select>
        </Field>
      </div>
      <Consent id={id("consent")} error={errors.consent} />
      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {serverError}
        </p>
      )}
      <div className="flex flex-col items-start gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-royal px-7 font-semibold text-white transition-colors hover:bg-royal-hover disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Get my free audit"}
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-sm text-mute">{promise}</p>
      </div>
    </form>
  );
}
