import type { Faq } from "./services";
import { site } from "./site";

export const homeFaqs: Faq[] = [
  {
    q: "How soon can we start?",
    a: "Usually within 10–14 days of signing. That covers onboarding, access to your accounts, an audit and your first month's plan.",
  },
  {
    q: "Is there a minimum contract?",
    a: "Monthly retainers have a minimum of [3] months — that's how long it takes to test, learn and show real results. After that it's month to month. One-off projects have no lock-in.",
  },
  {
    q: "Who owns the content?",
    a: "You do. Once an invoice is paid, the final content, raw files, ad accounts and data are yours. We only ask to feature the work in our portfolio, and you can say no.",
  },
  {
    q: "What ad budget do I need?",
    a: "We recommend at least ₹[X] a month in ad spend so campaigns have enough data to learn. Below that, we'll usually suggest starting with organic content and a strong offer first.",
  },
  {
    q: "How do you report results?",
    a: "A live dashboard you can open any time, plus a monthly review call in plain English: what worked, what didn't and what we're changing next.",
  },
  {
    q: `Do you work with brands outside India or ${site.city}?`,
    a: `Yes. Most of our work happens remotely over WhatsApp, video calls and shared dashboards. For shoots outside ${site.city}, travel is added to the quote.`,
  },
];

export const processSteps = [
  { title: "Discover", when: "Week 1", desc: "Audit of your accounts, competitors and goals." },
  { title: "Strategy", when: "Week 1–2", desc: "A clear plan: channels, content, budget and KPIs." },
  { title: "Create", when: "Week 2–3", desc: "Our in-house team scripts, shoots, designs and builds." },
  { title: "Launch", when: "Week 3", desc: "Content goes live and campaigns start spending." },
  { title: "Optimise & Scale", when: "Month 2+", desc: "Weekly tests; we cut what loses and scale what wins." },
];

export const whoFor = {
  for: [
    "Brands with a product people already buy, ready to grow faster",
    "Founders who want one team for content, ads and website",
    "Teams who want honest numbers, not vanity metrics",
    "Businesses ready to invest in growth for at least a few months",
  ],
  notFor: [
    "Anyone looking for overnight virality or guaranteed followers",
    "Brands that want bought followers or fake engagement",
    "Buyers looking for the cheapest posting service",
    "Teams who can't share feedback or approvals within a few days",
  ],
};

/** The 10-point free audit — used in the hero, on /how-we-work and in the audit offer. */
export const auditPoints = [
  { title: "Profile & first impression", desc: "Bio, highlights and grid — does a new visitor get it in 3 seconds?" },
  { title: "Content mix & consistency", desc: "What you post, how often, and what's missing." },
  { title: "Reel hooks & retention", desc: "Where viewers drop off in your last 10 reels." },
  { title: "Engagement & replies", desc: "How fast comments and DMs get answered." },
  { title: "Ad account structure", desc: "Campaigns, audiences and budget split." },
  { title: "Tracking: Pixel, CAPI & GA4", desc: "Are leads and sales actually being counted?" },
  { title: "Creative fatigue", desc: "Which ads are burning out and need replacing." },
  { title: "Cost per lead / ROAS", desc: "Your real numbers versus what's achievable." },
  { title: "Website speed on mobile", desc: "Load time and what's slowing it down." },
  { title: "Landing page & enquiry flow", desc: "Why visitors leave without calling or buying." },
];

export const budgets =["Under ₹50k", "₹50k–1L", "₹1L–3L", "₹3L+"] as const;
export const timelines = ["ASAP", "Within 1 month", "Within 3 months"] as const;
export const heardFrom = ["Instagram", "Google search", "LinkedIn", "Referral", "Saw your work", "Other"] as const;
