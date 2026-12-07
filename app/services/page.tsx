import type { Metadata } from "next";
import { packages, packageRows } from "@/data/services";
import { Check, Cross } from "@/components/Icons";
import { PageHero, Section, SectionHeader, CtaPair, ButtonLink, AUDIT_HREF } from "@/components/ui";
import { ServicesGrid, ProcessTimeline } from "@/components/sections";
import { pageMeta } from "@/lib/seo";
import { canShow, Ph } from "@/lib/placeholder";

export const metadata: Metadata = pageMeta({
  title: "Services — Social Media, Content, Ads & Websites",
  description:
    "Social media management, content creation, performance marketing and website creation — one in-house team. Compare packages and get a free audit.",
  path: "/services",
  ogTitle: "Four services. One team. Built for sales.",
  eyebrow: "Services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Four services. One team. Built to grow sales."
        sub="Use one service or combine them. Strategy, creative and ads are planned together, so nothing gets lost between agencies."
      >
        <CtaPair location="services_hero" />
      </PageHero>

      <ServicesGrid withHeader={false} />

      <Section labelledBy="packages-title" className="bg-ink-2">
        <SectionHeader
          id="packages-title"
          eyebrow="Packages"
          title="Three plans. Growth is the one we recommend."
          intro="Growth is where content and ads start working together, so it's where results usually show up. Every plan is tailored after your free audit."
        />
        <ul className="grid items-center gap-5 lg:grid-cols-3 lg:gap-0">
          {packages.map((p, col) => (
            <li
              key={p.name}
              className={
                p.featured
                  ? "card relative z-10 flex flex-col border-2 border-sky bg-[radial-gradient(90%_70%_at_50%_0%,rgb(30_79_216/0.38),#0d0f1a_75%)] p-8 shadow-2xl shadow-royal/30 md:p-10 lg:-my-4 lg:scale-[1.04]"
                  : `card flex flex-col p-7 md:p-8 ${col === 0 ? "lg:rounded-r-none lg:border-r-0" : "lg:rounded-l-none lg:border-l-0"}`
              }
            >
              {p.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-royal px-4 py-1.5 text-xs font-semibold shadow-lg">
                  {p.badge}
                </span>
              )}
              <h3 className={`font-semibold ${p.featured ? "text-3xl" : "text-2xl"}`}>{p.name}</h3>
              <p className="mt-2 text-sm text-mute">{p.for}</p>
              {canShow(p.price) && (
                <p className="mt-6">
                  <span className={`font-semibold ${p.featured ? "text-4xl" : "text-3xl"}`}><Ph>{p.price}</Ph></span>
                  <span className="text-sm text-mute">/month</span>
                </p>
              )}
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {packageRows.map((r) => {
                  const v = r.values[col]!;
                  if (!canShow(typeof v === "string" ? v : "x")) return null;
                  return (
                    <li key={r.label} className={`flex gap-3 ${v === false ? "text-mute-2" : ""}`}>
                      {v === false ? (
                        <Cross className="mt-0.5 h-4 w-4 shrink-0 opacity-60" />
                      ) : (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
                      )}
                      <span>
                        {v === false ? <span className="line-through decoration-white/20">{r.label}</span> : r.label}
                        {typeof v === "string" && <span className="text-mute">: <Ph>{v}</Ph></span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <ButtonLink
                href={AUDIT_HREF}
                variant={p.featured ? "primary" : "secondary"}
                className="mt-8"
              >
                {p.cta}
              </ButtonLink>
              {p.featured && <p className="mt-3 text-center text-xs text-mute">Starts with a free audit. Tailored to you.</p>}
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-mute-2">Ad spend is paid directly to Meta/Google and is separate from our fees. Prices exclude GST.</p>
      </Section>

      <ProcessTimeline />
    </>
  );
}
