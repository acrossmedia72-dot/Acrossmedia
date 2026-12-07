/**
 * PROOF — clients, case studies, creative, testimonials, team.
 * Everything here must be REAL. The entries below are templates with [BRACKETED] fields:
 * they show in previews (highlighted) and are hidden in production until every field is filled.
 * Put images in /public/work, /public/clients, /public/team (WebP or AVIF).
 */
import type { Industry } from "./industries";
import type { Service } from "./services";

/* ---------- Client logos (8–12) ---------- */
export type Client = { name: string; logo: string; industry: Industry["slug"] };

export const clients: Client[] = [
  { name: "[Client 1]", logo: "[/clients/client-1.svg]", industry: "fashion" },
  { name: "[Client 2]", logo: "[/clients/client-2.svg]", industry: "real-estate" },
  { name: "[Client 3]", logo: "[/clients/client-3.svg]", industry: "food-and-beverage" },
  { name: "[Client 4]", logo: "[/clients/client-4.svg]", industry: "d2c" },
  { name: "[Client 5]", logo: "[/clients/client-5.svg]", industry: "b2b" },
  { name: "[Client 6]", logo: "[/clients/client-6.svg]", industry: "fashion" },
  { name: "[Client 7]", logo: "[/clients/client-7.svg]", industry: "real-estate" },
  { name: "[Client 8]", logo: "[/clients/client-8.svg]", industry: "d2c" },
];

/* ---------- Case studies ---------- */
export type Metric = { label: string; value: string; before?: string; after?: string; timeframe: string };

export type CaseStudy = {
  slug: string;
  client: string;
  logo: string;
  industry: Industry["slug"];
  services: Service["slug"][];
  /** Headline result for cards, e.g. "412 qualified leads in 90 days" */
  headline: string;
  cover: string;
  coverAlt: string;
  summary: string;
  challenge: string;
  strategy: string[];
  executed: string[];
  creatives: { src: string; alt: string }[];
  results: Metric[];
  testimonial?: { quote: string; name: string; role: string };
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "case-study-1",
    client: "[Client Name]",
    logo: "[/clients/client-1.svg]",
    industry: "real-estate",
    services: ["performance-marketing", "website-creation"],
    headline: "[412] qualified leads in [90] days",
    cover: "[/work/case-1-cover.webp]",
    coverAlt: "[Describe the cover image]",
    summary: "[One sentence: what the client does and what we were hired to fix.]",
    challenge: "[What wasn't working before — with a number if possible.]",
    strategy: ["[Key decision 1]", "[Key decision 2]", "[Key decision 3]"],
    executed: ["[What we built or ran 1]", "[What we built or ran 2]", "[What we built or ran 3]"],
    creatives: [
      { src: "[/work/case-1-creative-1.webp]", alt: "[Describe creative 1]" },
      { src: "[/work/case-1-creative-2.webp]", alt: "[Describe creative 2]" },
      { src: "[/work/case-1-creative-3.webp]", alt: "[Describe creative 3]" },
    ],
    results: [
      { label: "Qualified leads", value: "[412]", before: "[60/mo]", after: "[137/mo]", timeframe: "[90 days]" },
      { label: "Cost per lead", value: "[−41%]", before: "[₹X]", after: "[₹Y]", timeframe: "[90 days]" },
      { label: "Site visits booked", value: "[N]", timeframe: "[90 days]" },
    ],
    testimonial: { quote: "[Real quote from the client]", name: "[Full name]", role: "[Role, Company]" },
    featured: true,
  },
  {
    slug: "case-study-2",
    client: "[Client Name]",
    logo: "[/clients/client-2.svg]",
    industry: "food-and-beverage",
    services: ["content-creation", "social-media-management"],
    headline: "[+220%] weekend orders in [60] days",
    cover: "[/work/case-2-cover.webp]",
    coverAlt: "[Describe the cover image]",
    summary: "[One sentence: what the client does and what we were hired to fix.]",
    challenge: "[What wasn't working before — with a number if possible.]",
    strategy: ["[Key decision 1]", "[Key decision 2]", "[Key decision 3]"],
    executed: ["[What we built or ran 1]", "[What we built or ran 2]", "[What we built or ran 3]"],
    creatives: [
      { src: "[/work/case-2-creative-1.webp]", alt: "[Describe creative 1]" },
      { src: "[/work/case-2-creative-2.webp]", alt: "[Describe creative 2]" },
    ],
    results: [
      { label: "Weekend orders", value: "[+220%]", before: "[N/weekend]", after: "[N/weekend]", timeframe: "[60 days]" },
      { label: "Reel reach", value: "[N]", timeframe: "[60 days]" },
      { label: "Direct orders share", value: "[N%]", timeframe: "[60 days]" },
    ],
    testimonial: { quote: "[Real quote from the client]", name: "[Full name]", role: "[Role, Company]" },
    featured: true,
  },
  {
    slug: "case-study-3",
    client: "[Client Name]",
    logo: "[/clients/client-4.svg]",
    industry: "d2c",
    services: ["performance-marketing", "content-creation"],
    headline: "[4.1x] ROAS in [120] days",
    cover: "[/work/case-3-cover.webp]",
    coverAlt: "[Describe the cover image]",
    summary: "[One sentence: what the client does and what we were hired to fix.]",
    challenge: "[What wasn't working before — with a number if possible.]",
    strategy: ["[Key decision 1]", "[Key decision 2]", "[Key decision 3]"],
    executed: ["[What we built or ran 1]", "[What we built or ran 2]", "[What we built or ran 3]"],
    creatives: [
      { src: "[/work/case-3-creative-1.webp]", alt: "[Describe creative 1]" },
      { src: "[/work/case-3-creative-2.webp]", alt: "[Describe creative 2]" },
    ],
    results: [
      { label: "ROAS", value: "[4.1x]", before: "[1.6x]", after: "[4.1x]", timeframe: "[120 days]" },
      { label: "Cost per purchase", value: "[−38%]", timeframe: "[120 days]" },
      { label: "Monthly revenue from ads", value: "[₹N]", timeframe: "[120 days]" },
    ],
    testimonial: { quote: "[Real quote from the client]", name: "[Full name]", role: "[Role, Company]" },
    featured: true,
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

/* ---------- Creative gallery (real reels/posts only) ---------- */
export type Creative = {
  kind: "reel" | "post";
  src: string; // image, or poster frame for a reel
  video?: string; // optional MP4 for reels
  alt: string;
  client: string;
  industry: Industry["slug"];
  service: Service["slug"];
};

export const creatives: Creative[] = [
  { kind: "reel", src: "[/work/reel-1.webp]", alt: "[What the reel shows]", client: "[Client]", industry: "fashion", service: "content-creation" },
  { kind: "post", src: "[/work/post-1.webp]", alt: "[What the post shows]", client: "[Client]", industry: "real-estate", service: "social-media-management" },
  { kind: "reel", src: "[/work/reel-2.webp]", alt: "[What the reel shows]", client: "[Client]", industry: "food-and-beverage", service: "content-creation" },
  { kind: "post", src: "[/work/post-2.webp]", alt: "[What the post shows]", client: "[Client]", industry: "d2c", service: "performance-marketing" },
  { kind: "reel", src: "[/work/reel-3.webp]", alt: "[What the reel shows]", client: "[Client]", industry: "b2b", service: "social-media-management" },
  { kind: "post", src: "[/work/post-3.webp]", alt: "[What the post shows]", client: "[Client]", industry: "fashion", service: "content-creation" },
];

/* ---------- Testimonials (3 real ones) ---------- */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  photo: string;
  logo: string;
  result: string;
  videoUrl?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote: "[Real quote, in the client's own words]",
    name: "[Full name]",
    role: "[Role]",
    company: "[Company]",
    photo: "[/team/testimonial-1.webp]",
    logo: "[/clients/client-1.svg]",
    result: "[The result they mention, e.g. 2x enquiries in 3 months]",
  },
  {
    quote: "[Real quote, in the client's own words]",
    name: "[Full name]",
    role: "[Role]",
    company: "[Company]",
    photo: "[/team/testimonial-2.webp]",
    logo: "[/clients/client-2.svg]",
    result: "[The result they mention]",
  },
  {
    quote: "[Real quote, in the client's own words]",
    name: "[Full name]",
    role: "[Role]",
    company: "[Company]",
    photo: "[/team/testimonial-3.webp]",
    logo: "[/clients/client-3.svg]",
    result: "[The result they mention]",
  },
];

/** Optional video testimonial (YouTube/Vimeo embed URL or MP4). */
export const videoTestimonial = {
  embedUrl: "[https://www.youtube-nocookie.com/embed/VIDEO_ID]",
  title: "[Client name] on working with AcrossMedia",
};

/* ---------- About page ---------- */
export const team: { name: string; role: string; photo: string }[] = [
  { name: "[Full name]", role: "[Role]", photo: "[/team/person-1.webp]" },
  { name: "[Full name]", role: "[Role]", photo: "[/team/person-2.webp]" },
  { name: "[Full name]", role: "[Role]", photo: "[/team/person-3.webp]" },
  { name: "[Full name]", role: "[Role]", photo: "[/team/person-4.webp]" },
];

export const culturePhotos: { src: string; alt: string }[] = [
  { src: "[/team/studio-1.webp]", alt: "[Describe the photo]" },
  { src: "[/team/studio-2.webp]", alt: "[Describe the photo]" },
  { src: "[/team/studio-3.webp]", alt: "[Describe the photo]" },
];

export const milestones: { year: string; title: string; desc: string }[] = [
  { year: "[YYYY]", title: "AcrossMedia is founded", desc: "[How it started — people, first clients.]" },
  { year: "[YYYY]", title: "[Milestone]", desc: "[One line]" },
  { year: "[YYYY]", title: "[Milestone]", desc: "[One line]" },
  { year: "[YYYY]", title: "AcrossAds launches", desc: "Our sister company starts building AI-driven ad automation." },
];

/* ---------- Insights (blog) — nav link & newsletter appear only at 3+ articles ---------- */
export const insights: { slug: string; title: string }[] = [];
export const SHOW_INSIGHTS = insights.length >= 3;
