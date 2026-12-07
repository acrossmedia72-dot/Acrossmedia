"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { services } from "@/data/services";
import { budgets, timelines, heardFrom } from "@/data/content";
import { ArrowRight } from "../Icons";
import { Field, Consent, Honeypot, PHONE_PATTERN, collectErrors, submitLead, promise } from "./shared";

const messages: Record<string, string> = {
  name: "Please tell us your name.",
  email: "Please enter a valid email address.",
  whatsapp: "Please enter a valid WhatsApp number, e.g. 98765 43210.",
  brand: "Please tell us your brand or company name.",
  handle: "Please add your website or Instagram handle.",
  budget: "Please choose a monthly budget.",
  goals: "Please tell us a little about your goals.",
  consent: "Please tick the box so we can contact you.",
};

export function EnquiryForm() {
  const router = useRouter();
  const uid = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [preselected, setPreselected] = useState<string[]>([]);

  // Pre-fill the service from links like /contact?service=performance-marketing#enquiry
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).getAll("service");
    setPreselected(wanted.filter((w) => services.some((s) => s.slug === w)));
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const errs = collectErrors(form, messages);
    const chosen = fd.getAll("services").map(String);
    if (chosen.length === 0) errs.services = "Please choose at least one service.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      (form.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    const res = await submitLead({
      type: "contact",
      location: "contact_page",
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      whatsapp: String(fd.get("whatsapp") ?? ""),
      brand: String(fd.get("brand") ?? ""),
      handle: String(fd.get("handle") ?? ""),
      services: chosen,
      budget: String(fd.get("budget") ?? ""),
      timeline: String(fd.get("timeline") ?? ""),
      goals: String(fd.get("goals") ?? ""),
      source: String(fd.get("source") ?? ""),
      consent: fd.get("consent") === "on",
      company_url: String(fd.get("company_url") ?? ""),
    });
    if (res.ok) router.push("/thank-you?type=contact");
    else {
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
    <form noValidate onSubmit={onSubmit} className="relative space-y-6" aria-label="Project enquiry">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("name")} label="Name" required error={errors.name}>
          <input id={id("name")} name="name" required autoComplete="name" className="field" {...err("name")} />
        </Field>
        <Field id={id("email")} label="Email" required error={errors.email}>
          <input id={id("email")} name="email" type="email" required autoComplete="email" className="field" {...err("email")} />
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
        <Field id={id("brand")} label="Brand / company" required error={errors.brand}>
          <input id={id("brand")} name="brand" required autoComplete="organization" className="field" {...err("brand")} />
        </Field>
      </div>
      <Field id={id("handle")} label="Website or Instagram handle" required error={errors.handle}>
        <input id={id("handle")} name="handle" required placeholder="yourbrand.com or @yourbrand" className="field" {...err("handle")} />
      </Field>

      <fieldset aria-describedby={errors.services ? `${id("services")}-error` : undefined}>
        <legend className="mb-3 text-sm font-medium">
          Services you&apos;re interested in<span className="text-sky" aria-hidden="true"> *</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <span key={s.slug}>
              <input
                type="checkbox"
                id={id(`svc-${s.slug}`)}
                name="services"
                value={s.name}
                key={`${s.slug}-${preselected.includes(s.slug)}`}
                defaultChecked={preselected.includes(s.slug)}
                className="chip-input"
              />
              <label htmlFor={id(`svc-${s.slug}`)} className="chip">{s.name}</label>
            </span>
          ))}
        </div>
        {errors.services && (
          <p id={`${id("services")}-error`} role="alert" className="mt-2 text-xs text-red-300">{errors.services}</p>
        )}
      </fieldset>

      <fieldset aria-describedby={errors.budget ? `${id("budget")}-error` : undefined}>
        <legend className="mb-3 text-sm font-medium">
          Monthly budget<span className="text-sky" aria-hidden="true"> *</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b, i) => (
            <span key={b}>
              <input type="radio" id={id(`budget-${i}`)} name="budget" value={b} required className="chip-input" />
              <label htmlFor={id(`budget-${i}`)} className="chip">{b}</label>
            </span>
          ))}
        </div>
        {errors.budget && <p id={`${id("budget")}-error`} role="alert" className="mt-2 text-xs text-red-300">{errors.budget}</p>}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id("timeline")} label="When do you want to start?">
          <select id={id("timeline")} name="timeline" defaultValue="" className="field">
            <option value="">Select</option>
            {timelines.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
        <Field id={id("source")} label="How did you hear about us?">
          <select id={id("source")} name="source" defaultValue="" className="field">
            <option value="">Select</option>
            {heardFrom.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field id={id("goals")} label="Tell us about your goals" required error={errors.goals} hint="What do you want more of — leads, sales, followers, footfall? Any targets?">
        <textarea
          id={id("goals")}
          name="goals"
          required
          rows={5}
          minLength={10}
          className="field resize-y"
          {...err("goals")}
          aria-describedby={errors.goals ? `${id("goals")}-error` : `${id("goals")}-hint`}
        />
      </Field>

      <Consent id={id("consent")} error={errors.consent} />

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {serverError}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-royal px-7 font-semibold text-white transition-colors hover:bg-royal-hover disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send enquiry"}
          <ArrowRight className="h-4 w-4" />
        </button>
        <p className="text-sm text-mute">{promise}</p>
      </div>
    </form>
  );
}
