export type Faq = { q: string; a: string };

export type Service = {
  slug: "social-media-management" | "content-creation" | "performance-marketing" | "website-creation";
  name: string;
  icon: "social" | "content" | "ads" | "web";
  outcome: string;
  bullets: [string, string, string];
  metaTitle: string;
  metaDescription: string;
  hero: { title: string; sub: string };
  problem: { title: string; body: string; points: string[] };
  included: { title: string; desc: string }[];
  deliverablesTitle: string;
  deliverables: string[];
  process: { title: string; desc: string }[];
  relatedCaseStudy?: string;
  faqs: Faq[];
  /** Right-hand showcase in the service hero. Bracketed paths show as boxes in preview and are hidden in production. */
  showcase?: Showcase;
};

/** src ending in .mp4/.webm renders as a muted looping video (poster required); anything else as an image. */
export type ShowcaseItem = { src: string; alt: string; poster?: string };
export type Showcase =
  | { kind: "reels-posts"; reels: ShowcaseItem[]; posts: ShowcaseItem[] }
  | { kind: "lead-collage"; items: ShowcaseItem[]; caption: string }
  | { kind: "screen-recording"; video: ShowcaseItem; caption: string };

export const services: Service[] = [
  {
    slug: "social-media-management",
    name: "Social Media Management",
    icon: "social",
    outcome: "An always-on feed that builds trust and brings in enquiries.",
    bullets: ["Monthly content calendar", "Posting, comments & DMs handled", "Plain-English monthly report"],
    metaTitle: "Social Media Management Agency",
    metaDescription:
      "Done-for-you social media management for Instagram, Facebook and LinkedIn — strategy, calendar, posting, community and monthly reporting by an in-house team.",
    hero: {
      title: "Turn your social feed into a steady source of customers.",
      sub: "We plan, post and manage your Instagram, Facebook and LinkedIn — so your brand shows up every week and people actually reply.",
    },
    problem: {
      title: "Posting isn't the same as growing.",
      body: "Most brands post when they remember, copy trends that don't fit and can't tell if any of it works. Followers creep up. Enquiries don't.",
      points: [
        "No plan, so every week starts from zero",
        "Comments and DMs left unanswered for days",
        "Reports full of likes instead of leads",
      ],
    },
    included: [
      { title: "Strategy & content pillars", desc: "Who you're talking to, what you stand for and what to post about — agreed before anything goes live." },
      { title: "Monthly content calendar", desc: "Every post planned a month ahead in one shared doc. You approve it once." },
      { title: "Captions & copywriting", desc: "Short, clear captions in your brand voice, with a reason to act." },
      { title: "Posting & scheduling", desc: "Published at the times your audience is actually online." },
      { title: "Community management", desc: "Comments and DMs answered during business hours; sales enquiries passed to your team on WhatsApp." },
      { title: "Monthly report & review call", desc: "What worked, what didn't and what we're changing next month — in plain English." },
    ],
    deliverablesTitle: "Deliverables per month",
    deliverables: [
      "[12] feed posts & carousels",
      "[8] reels",
      "[20] stories",
      "Community management, Mon–Sat",
      "[1] strategy & review call",
    ],
    process: [
      { title: "Audit", desc: "We review your profiles, competitors and past content." },
      { title: "Plan", desc: "Content pillars, tone of voice and a 30-day calendar." },
      { title: "Create & post", desc: "Our team makes, schedules and publishes everything." },
      { title: "Review & improve", desc: "Monthly report and call; next month gets sharper." },
    ],
    relatedCaseStudy: "case-study-1",
    faqs: [
      {
        q: "Which platforms do you manage?",
        a: "Instagram, Facebook and LinkedIn as standard, with YouTube Shorts on request. We'll recommend the two or three that matter for your customers instead of spreading you thin.",
      },
      {
        q: "Do I need to approve every post?",
        a: "You approve the monthly calendar once, in one shared document. After that we post on schedule, and you can flag changes before any post goes live.",
      },
      {
        q: "Will you reply to comments and DMs?",
        a: "Yes. We reply during business hours using a reply guide we agree with you. Sales enquiries go straight to your team on WhatsApp.",
      },
      {
        q: "How soon will we see results?",
        a: "You'll have a consistent, on-brand feed from month one. Engagement and enquiry trends usually become clear by month three — we show you the trend every month, not just the highlights.",
      },
    ],
  },
  {
    slug: "content-creation",
    name: "Content Creation",
    icon: "content",
    outcome: "Reels and posts that stop the scroll and make people act.",
    bullets: ["Hook-first reel scripts", "In-house shoots & editing", "Carousels, statics & motion"],
    metaTitle: "Reels & Content Creation Agency",
    metaDescription:
      "Scroll-stopping reels, shoots, carousels and ad creatives — scripted, shot and edited in-house for Instagram, YouTube Shorts and Meta ads.",
    hero: {
      title: "Content that stops the scroll — and gets people to act.",
      sub: "Scripts, shoots, edits and design made by our in-house team, built for how people actually watch on their phones.",
    },
    problem: {
      title: "Nice-looking content that nobody remembers.",
      body: "Most brand content looks fine and does nothing. It hooks too late, doesn't suit the platform and gives the viewer no next step.",
      points: [
        "Reels that lose people in the first second",
        "Stock-looking posts that blend into the feed",
        "No call to action, so no sales",
      ],
    },
    included: [
      { title: "Concepts & hook scripts", desc: "Every reel starts with a hook written for the first second, and a clear story." },
      { title: "Shoot planning & direction", desc: "Shot lists, props, talent and locations sorted before the day." },
      { title: "Production", desc: "Our own crew shoots at your store, site, kitchen or office." },
      { title: "Editing & sound", desc: "Fast-paced edits with captions, music and platform-native formats." },
      { title: "Design & motion", desc: "Carousels, statics and motion graphics in your brand style." },
      { title: "Ad-ready variations", desc: "Every key piece cut into ad sizes so it can be tested in paid campaigns." },
    ],
    deliverablesTitle: "Deliverables per month",
    deliverables: ["[8] reels", "[10] carousels or statics", "[1] shoot day", "[6] ad creative variations"],
    process: [
      { title: "Brief", desc: "Goals, audience, offer and must-haves." },
      { title: "Script & storyboard", desc: "Hooks and scripts approved before we shoot." },
      { title: "Shoot & edit", desc: "Produced and edited by our in-house team." },
      { title: "Review & publish", desc: "Two revision rounds, then it goes live." },
    ],
    relatedCaseStudy: "case-study-2",
    showcase: {
      kind: "reels-posts",
      reels: [
        { src: "[/showcase/reel-1.mp4]", poster: "[/showcase/reel-1.webp]", alt: "[Describe reel 1 — brand and idea]" },
        { src: "[/showcase/reel-2.mp4]", poster: "[/showcase/reel-2.webp]", alt: "[Describe reel 2 — brand and idea]" },
      ],
      posts: [
        { src: "[/showcase/post-1.webp]", alt: "[Describe post 1]" },
        { src: "[/showcase/post-2.webp]", alt: "[Describe post 2]" },
      ],
    },
    faqs: [
      {
        q: "Do you shoot on location?",
        a: "Yes. We shoot at your store, site, kitchen or office, and plan everything in a shot list beforehand so the day runs quickly.",
      },
      {
        q: "Who owns the content you make?",
        a: "You do. Once the invoice is paid, the final files are yours to use anywhere. We only ask to feature the work in our portfolio — and you can say no.",
      },
      {
        q: "Can you use our existing photos and videos?",
        a: "Yes. We audit what you already have, reuse what's strong and fill the gaps with new shoots.",
      },
      {
        q: "How many revisions are included?",
        a: "Two rounds per piece. Most pieces need one, because we agree the script before we shoot.",
      },
    ],
  },
  {
    slug: "performance-marketing",
    name: "Performance Marketing",
    icon: "ads",
    outcome: "Meta and Google ads built for leads and sales, not clicks.",
    bullets: ["Meta & Google ad campaigns", "Weekly creative & audience tests", "Pixel, CAPI & GA4 tracking"],
    metaTitle: "Performance Marketing Agency — Meta & Google Ads",
    metaDescription:
      "Meta and Google ads managed for leads and sales — tracking setup, weekly creative testing, optimisation and live dashboards that show cost per lead and ROAS.",
    hero: {
      title: "Ads that bring in leads and sales — and prove it.",
      sub: "We plan, launch and optimise Meta and Google campaigns, test new creative every week and report the numbers that matter: cost per lead, ROAS and revenue.",
    },
    problem: {
      title: "Spending more, selling the same.",
      body: "Boosted posts, broken tracking and one ad running for months. Money goes out, but nobody can say which rupee brought in a customer.",
      points: [
        "Tracking that misses real conversions",
        "The same creative running until it burns out",
        "Reports that show clicks, not customers",
      ],
    },
    included: [
      { title: "Account & tracking audit", desc: "We find what's leaking before we spend another rupee." },
      { title: "Pixel, Conversions API & GA4", desc: "Accurate tracking so every lead and sale is counted." },
      { title: "Campaign & audience strategy", desc: "A structure built for your goal — leads, purchases or site visits." },
      { title: "Creative testing", desc: "New hooks, formats and offers tested every week; budget follows the winners." },
      { title: "Landing page advice", desc: "Clear fixes so more clicks turn into enquiries." },
      { title: "Live dashboard & monthly review", desc: "Cost per lead, ROAS and revenue — open it any time." },
    ],
    deliverablesTitle: "Deliverables per month",
    deliverables: [
      "Campaign management on Meta & Google",
      "[4] new ad creatives tested",
      "Weekly optimisation",
      "Live dashboard + monthly review call",
    ],
    process: [
      { title: "Audit & tracking", desc: "Fix tracking and find quick wins." },
      { title: "Plan", desc: "Offer, audiences, budget split and KPIs." },
      { title: "Launch & test", desc: "Campaigns live with multiple creatives." },
      { title: "Optimise & scale", desc: "Cut what loses, scale what wins." },
    ],
    relatedCaseStudy: "case-study-3",
    showcase: {
      kind: "lead-collage",
      caption: "Real leads from our Meta campaigns. Names and numbers blurred for privacy.",
      items: [
        { src: "[/showcase/leads-1.webp]", alt: "[Meta Leads Center screenshot 1, personal details blurred]" },
        { src: "[/showcase/leads-2.webp]", alt: "[Meta Leads Center screenshot 2, personal details blurred]" },
        { src: "[/showcase/leads-3.webp]", alt: "[Ads Manager results screenshot, personal details blurred]" },
        { src: "[/showcase/leads-4.webp]", alt: "[WhatsApp enquiry screenshot, personal details blurred]" },
        { src: "[/showcase/leads-5.webp]", alt: "[Meta lead form screenshot, personal details blurred]" },
        { src: "[/showcase/leads-6.webp]", alt: "[Leads spreadsheet / CRM screenshot, personal details blurred]" },
      ],
    },
    faqs: [
      {
        q: "What ad budget do I need?",
        a: "We recommend at least ₹[X] a month in ad spend so campaigns get enough data to learn. Below that, we'll usually suggest starting with organic content.",
      },
      {
        q: "Do you run Google Ads as well as Meta?",
        a: "Yes — Google Search, Performance Max and YouTube, alongside Meta (Facebook and Instagram).",
      },
      {
        q: "Who owns the ad accounts?",
        a: "You do. We work inside your Business Manager and Google Ads account with partner access, so your data and history stay with you.",
      },
      {
        q: "How do you report results?",
        a: "A live dashboard you can open any time, plus a monthly review call. We report cost per lead, cost per purchase, ROAS and revenue — not vanity metrics.",
      },
    ],
  },
  {
    slug: "website-creation",
    name: "Website Creation",
    icon: "web",
    outcome: "Fast, mobile-first websites that turn visitors into enquiries.",
    bullets: ["Conversion-focused design", "Fast, mobile-first build", "Tracking & SEO basics set up"],
    metaTitle: "Website & Landing Page Design Agency",
    metaDescription:
      "Fast, mobile-first websites and landing pages designed to convert — copy, design, development, SEO basics and conversion tracking, built in-house.",
    hero: {
      title: "Websites that turn visitors into enquiries.",
      sub: "Fast, mobile-first websites and landing pages designed around one goal: getting the right visitor to call, book or buy.",
    },
    problem: {
      title: "A website that looks fine but doesn't sell.",
      body: "Slow pages, unclear offers and forms nobody fills in. Your ads and social send people there — and they leave.",
      points: [
        "Pages that crawl on mobile data",
        "No clear next step for visitors",
        "No tracking, so you can't see what works",
      ],
    },
    included: [
      { title: "Conversion strategy & sitemap", desc: "What each page must do, and the path from visit to enquiry." },
      { title: "Copywriting", desc: "Clear headlines and offers written for your customers." },
      { title: "Mobile-first design", desc: "Designed for phones first, then scaled up." },
      { title: "Development", desc: "Built on Next.js, Shopify or WordPress — whichever fits your team." },
      { title: "Speed, SEO basics & schema", desc: "Fast load times, clean structure and search-ready markup." },
      { title: "Tracking & handover", desc: "GA4, Meta Pixel and form tracking set up, plus a training walkthrough." },
    ],
    deliverablesTitle: "Deliverables per project",
    deliverables: [
      "Discovery workshop & sitemap",
      "Design for [N] pages",
      "Build, testing & launch",
      "[30] days of post-launch support",
    ],
    process: [
      { title: "Discover", desc: "Goals, audience, competitors and content." },
      { title: "Design", desc: "Wireframes, then full mobile-first designs." },
      { title: "Build", desc: "Development, content entry and testing." },
      { title: "Launch & support", desc: "Go live, track, and fix anything that comes up." },
    ],
    relatedCaseStudy: "case-study-1",
    showcase: {
      kind: "screen-recording",
      caption: "[Site name] — a website we designed and built.",
      video: { src: "[/showcase/website-recording.mp4]", poster: "[/showcase/website-recording.webp]", alt: "[Screen recording of a website we built]" },
    },
    faqs: [
      {
        q: "How long does a website take?",
        a: "A landing page usually takes [2–3] weeks and a full business website [4–8] weeks, depending on the number of pages and how ready your content is.",
      },
      {
        q: "Which platform do you build on?",
        a: "Next.js for fast marketing sites, Shopify for e-commerce and WordPress when your team edits content often. We'll recommend one based on your goals.",
      },
      {
        q: "Can I update the website myself?",
        a: "Yes. We set up an editor that suits your team and record a short training walkthrough at handover.",
      },
      {
        q: "Do you handle hosting and the domain?",
        a: "We set up hosting and connect your domain inside your own accounts, so you always own them.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** Packages on /services. Prices stay hidden in production until filled. */
/**
 * Packages use a "decoy" ladder: Starter is deliberately limited, Scale is the high anchor,
 * so Growth reads as the obvious value. Price Growth ~1.6–2x Starter and Scale ~2.5–3x Starter.
 */
export type Package = {
  name: string;
  price: string;
  for: string;
  badge?: string;
  featured?: boolean;
  cta: string;
};

export const packages: Package[] = [
  { name: "Starter", price: "₹[X]", for: "A consistent, professional presence.", cta: "Start with Starter" },
  {
    name: "Growth",
    price: "₹[Y]",
    for: "Content + ads working together to bring in leads.",
    badge: "Recommended · Best value",
    featured: true,
    cta: "Get the Growth plan",
  },
  { name: "Scale", price: "₹[Z]", for: "Every channel, full-funnel, for brands scaling fast.", cta: "Talk to us about Scale" },
];

/** Comparison rows: true = included, false = not included, string = specific value. Order matches packages. */
export const packageRows: { label: string; values: [boolean | string, boolean | string, boolean | string] }[] = [
  { label: "Platforms managed", values: ["1", "Up to 3", "Up to 3"] },
  { label: "Posts & carousels / month", values: ["[8]", "[12]", "[16]"] },
  { label: "Reels / month", values: ["[2]", "[8]", "[12]"] },
  { label: "Shoot day", values: [false, "1 / month", "2 / month"] },
  { label: "Comments & DMs handled", values: [false, true, true] },
  { label: "Meta ads management", values: [false, true, true] },
  { label: "Pixel, CAPI & GA4 tracking setup", values: [false, true, true] },
  { label: "Google ads", values: [false, false, true] },
  { label: "Landing page builds", values: [false, false, true] },
  { label: "Weekly creative testing", values: [false, false, true] },
  { label: "Reporting", values: ["Monthly PDF", "Live dashboard + monthly call", "Live dashboard + weekly call"] },
];

/** Engagement models teaser on the homepage. */
export const engagementModels = [
  { label: "Retainers", price: "from ₹[X]/month" },
  { label: "Projects", price: "from ₹[Y]" },
  { label: "Ad management", price: "from ₹[Z]/month or [N]% of spend" },
];
