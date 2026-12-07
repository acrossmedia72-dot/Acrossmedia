import type { Metadata } from "next";
import { auditPoints, homeFaqs } from "@/data/content";
import { getStat } from "@/data/stats";
import { site } from "@/data/site";
import { PageHero, Section, SectionHeader, CtaPair, JsonLd } from "@/components/ui";
import { FaqList, WhoFor } from "@/components/sections";
import { FinalCta } from "@/components/FinalCta";
import { Check } from "@/components/Icons";
import { faqSchema, pageMeta } from "@/lib/seo";
import { canShow, Ph } from "@/lib/placeholder";

export const metadata: Metadata = pageMeta({
  title: "How We Work — Process, Reporting & Our Promises",
  description:
    "Exactly what happens when you work with AcrossMedia: your first 30 days, the 10-point audit, how we report and the promises we put in writing.",
  path: "/how-we-work",
  ogTitle: "No black box. Here's exactly how we work.",
  eyebrow: "How we work",
});

const first30 = [
  {
    when: "Day 1–2",
    title: "Kick-off call",
    desc: "We learn your business, customers, margins and goals. You share access to your pages and ad accounts — you stay the owner.",
  },
  {
    when: "Day 3–7",
    title: "Audit & plan",
    desc: "We run the 10-point audit below and send a written plan: what to fix first, what to post, where to spend and what a good month looks like.",
  },
  {
    when: "Day 8–14",
    title: "Set-up & first content",
    desc: "Tracking fixed (Pixel, Conversions API, GA4), content calendar approved, first shoot or edit batch done.",
  },
  {
    when: "Day 15–30",
    title: "Go live & learn",
    desc: "Posts and ads go live. We test hooks, audiences and offers, cut what doesn't work and double down on what does.",
  },
  {
    when: "Day 30",
    title: "First review",
    desc: "A call and a one-page report: spend, leads, cost per lead, what we learned and the plan for month two.",
  },
];

const promises = [
  {
    title: "You own everything",
    desc: "Your pages, ad accounts, pixel, website and every file we make stay in your name. If we part ways, nothing is held back.",
  },
  {
    title: "Reports in plain English",
    desc: "Leads, cost per lead, sales and what we're changing next — not a page of likes and impressions.",
  },
  {
    title: "Reply within 1 working day",
    desc: "One point of contact on WhatsApp and email. Urgent ad issues get same-day attention.",
  },
  {
    title: "No surprise costs",
    desc: "Our fee and your ad spend are always separate and agreed in writing before anything goes live.",
  },
  {
    title: "Honest about fit",
    desc: "If your offer, budget or timing isn't ready for ads, we'll say so in the audit rather than take your money.",
  },
  {
    title: "Everything approved by you",
    desc: "No post, ad or page goes live without your sign-off on the calendar or creative.",
  },
];

const reportItems = [
  { label: "Leads & enquiries", desc: "From Meta lead forms, WhatsApp, calls and your website — counted in one place." },
  { label: "Cost per lead", desc: "What each enquiry cost, by campaign, so budget moves to what works." },
  { label: "Lead quality", desc: "We ask which leads turned into calls, visits or sales and optimise for those." },
  { label: "Content that worked", desc: "Top posts and reels by reach, saves and enquiries — and why." },
  { label: "Next month's plan", desc: "Three to five clear changes, agreed on the call." },
];

export default function HowWeWorkPage() {
  const leads = getStat("leads");
  const faqs = homeFaqs.filter((f) => canShow(f.q) && canShow(f.a));

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="How we work"
        title="No black box. Here's exactly what you get."
        sub="What happens in your first 30 days, what we check, how we report and what we promise — before you spend a rupee."
      >
        <CtaPair location="how_hero" />
        {leads && canShow(leads.value) && (
          <p className="mt-6 flex items-center gap-2 text-sm text-mute">
            <Check className="h-4 w-4 text-sky" />
            <span>
              <strong className="text-white">
                <Ph>{leads.value}</Ph>
              </strong>{" "}
              {leads.label.toLowerCase()} generated for clients so far
            </span>
          </p>
        )}
      </PageHero>

      {/* First 30 days */}
      <Section labelledBy="first30-title" className="!pt-4">
        <SectionHeader
          id="first30-title"
          eyebrow="Your first 30 days"
          title="What happens after you say yes."
          intro="A fixed onboarding plan, so you always know what's next and when."
        />
        <ol className="relative space-y-4 border-l border-line-strong pl-6 md:pl-8">
          {first30.map((s) => (
            <li key={s.title} className="relative">
              <span aria-hidden="true" className="absolute -left-[1.85rem] top-6 h-3 w-3 rounded-full border-2 border-sky bg-ink md:-left-[2.35rem]" />
              <div className="card grid gap-2 p-6 md:grid-cols-[9rem_1fr] md:gap-8">
                <p className="text-sm font-semibold text-sky">{s.when}</p>
                <div>
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mute">{s.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* 10-point audit */}
      <Section labelledBy="audit-points-title" className="bg-ink-2">
        <SectionHeader
          id="audit-points-title"
          eyebrow="The free audit"
          title="10 things we check before we touch your budget."
          intro="You get this audit free, whether or not you hire us. It's the same checklist we use for every client."
        />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {auditPoints.map((p, i) => (
            <li key={p.title} className="card p-5">
              <span className="text-sm font-semibold tabular-nums text-sky">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-semibold leading-snug">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mute">{p.desc}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Reporting */}
      <Section labelledBy="report-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow mb-4">Reporting</p>
            <h2 id="report-title" className="text-3xl font-semibold leading-[1.1] md:text-[2.5rem]">
              Every month, you&apos;ll know exactly what your money did.
            </h2>
            <p className="mt-5 leading-relaxed text-mute">
              A one-page report and a review call. No jargon, no vanity metrics — just the numbers that pay your bills and
              what we&apos;ll change next.
            </p>
          </div>
          <ul className="space-y-3">
            {reportItems.map((r) => (
              <li key={r.label} className="card flex gap-4 p-5">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                <div>
                  <h3 className="font-semibold">{r.label}</h3>
                  <p className="mt-1 text-sm text-mute">{r.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Promises */}
      <Section labelledBy="promises-title" className="bg-ink-2">
        <SectionHeader id="promises-title" eyebrow="Our promises" title="What we put in writing." />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {promises.map((p) => (
            <li key={p.title} className="card p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{p.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-mute-2">
          Visit us at {site.address.street}, {site.address.locality} — or meet on a video call.
        </p>
      </Section>

      <WhoFor />
      <FaqList faqs={faqs} className="bg-ink-2" />
      <FinalCta location="how_final_cta" />
    </>
  );
}
