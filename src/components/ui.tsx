import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, WhatsApp, Phone } from "./Icons";
import { TrackedLink } from "./TrackedLink";
import { site, whatsappHref, telHref } from "@/data/site";
import { canShow, isFilled, Ph, visible } from "@/lib/placeholder";

export const AUDIT_HREF = "/contact#audit";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 min-h-12 px-6 text-[0.95rem] whitespace-nowrap";
export const btnPrimary = `${btn} bg-royal text-white hover:bg-royal-hover shadow-[0_8px_30px_-8px_rgb(30_79_216/0.7)]`;
export const btnSecondary = `${btn} border border-line-strong text-white hover:border-white/40 hover:bg-white/5`;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  arrow?: boolean;
}) {
  return (
    <Link href={href} className={`${variant === "primary" ? btnPrimary : btnSecondary} ${className}`}>
      {children}
      {arrow && <ArrowRight className="h-4 w-4" />}
    </Link>
  );
}

export const whatsappAvailable = () => canShow(site.whatsapp.number);
export const phoneAvailable = () => canShow(site.phone.e164);

export function WhatsAppButton({
  location,
  label = "Chat on WhatsApp",
  message,
  className = "",
}: {
  location: string;
  label?: string;
  message?: string;
  className?: string;
}) {
  if (!whatsappAvailable()) return null;
  return (
    <TrackedLink
      event="whatsapp_click"
      location={location}
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${btnSecondary} ${className}`}
    >
      <WhatsApp className="h-5 w-5 text-wa" />
      {label}
      {!isFilled(site.whatsapp.number) && <span className="ph text-xs">[number]</span>}
    </TrackedLink>
  );
}

export function CallLink({ location, className = "" }: { location: string; className?: string }) {
  if (!phoneAvailable()) return null;
  return (
    <TrackedLink event="call_click" location={location} href={telHref()} className={className}>
      <Phone className="h-4 w-4" />
      <Ph>{site.phone.display}</Ph>
    </TrackedLink>
  );
}

/** One primary (Free Audit) + one secondary (WhatsApp) CTA — the standard pair for every section. */
export function CtaPair({
  location,
  primaryLabel = "Get a Free Audit",
  primaryHref = AUDIT_HREF,
  secondary,
  className = "",
}: {
  location: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondary?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
      {secondary ?? <WhatsAppButton location={location} />}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-20 md:py-28 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  action,
  center = false,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  center?: boolean;
}) {
  return (
    <div
      className={`mb-10 flex flex-col gap-6 md:mb-14 ${
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 id={id} className="text-3xl font-semibold leading-[1.1] md:text-[2.75rem]">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg leading-relaxed text-mute">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  sub,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
  /** Optional right-hand column (e.g. a work showcase). Falls back to one column when null. */
  aside?: ReactNode;
}) {
  const text = (
    <div>
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h1 className={`max-w-4xl font-semibold leading-[1.05] ${aside ? "text-4xl md:text-5xl xl:text-[3.5rem]" : "text-4xl md:text-6xl"}`}>{title}</h1>
      {sub && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute md:text-xl">{sub}</p>}
      {children && <div className="mt-9">{children}</div>}
    </div>
  );
  return (
    <section className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(60%_60%_at_70%_0%,rgb(30_79_216/0.35),transparent_70%)]"
      />
      <div className="container-x relative">
        {aside ? (
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            {text}
            {aside}
          </div>
        ) : (
          text
        )}
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function CheckList({ items, tone = "sky" }: { items: string[]; tone?: "sky" | "mute" }) {
  return (
    <ul className="space-y-3">
      {visible(items).map((item) => (
        <li key={item} className="flex gap-3 text-mute">
          <span
            aria-hidden="true"
            className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
              tone === "sky" ? "bg-royal/25 text-sky" : "bg-white/10 text-mute"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </span>
          <span>
            <Ph>{item}</Ph>
          </span>
        </li>
      ))}
    </ul>
  );
}
