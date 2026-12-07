/**
 * Business details. Replace every [BRACKETED] value with real data.
 * Anything left bracketed is hidden in production automatically.
 */
export const site = {
  name: "AcrossMedia",
  legalName: "[Registered business name]",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://acrossmedia.in").replace(/\/$/, ""),
  tagline: "Reach. Resonate. Revolve.", // used ONCE, in the footer
  blurb:
    "An in-house team running social media, content, performance marketing and websites for brands that want sales, not just likes.",
  description:
    "AcrossMedia is a 100% in-house social media, content, performance marketing and website team for D2C, real estate, food & B2B brands. Get a free audit.",

  city: "Mumbai",
  region: "Maharashtra",
  foundedYear: "[YYYY]",

  email: "acrossmedia72@gmail.com",
  phone: {
    display: "+91 70210 81263",
    e164: "+917021081263",
  },
  whatsapp: {
    number: "917021081263", // digits only, country code first, no +
    message: "Hi AcrossMedia! I'd like a free audit for my brand.",
  },
  address: {
    street: "Parinee I, Veera Desai Road, Andheri West",
    locality: "Mumbai",
    region: "Maharashtra",
    postalCode: "400053", // confirm PIN
    country: "IN",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Parinee+I%2C+Veera+Desai+Road%2C+Andheri+West%2C+Mumbai",
  mapEmbedUrl: "https://www.google.com/maps?q=Parinee+I%2C+Veera+Desai+Road%2C+Andheri+West%2C+Mumbai&output=embed",
  hours: {
    label: "Mon–Sat · 10:00–19:00 IST",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "19:00",
  },

  /** Cal.com event for the 20-min strategy call, e.g. "acrossmedia/strategy-call". */
  calLink: "[cal-username/20min]",

  socials: [
    { label: "Instagram", href: "https://www.instagram.com/across.media/", icon: "instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/145554686/", icon: "linkedin" },
  ],

  /** Google Business Profile rating — only fill if real. */
  google: {
    rating: "[4.9]",
    reviewCount: "[N]",
    reviewsUrl: "[https://g.page/r/your-review-link]",
  },

  /** Hero visual: a real muted showreel (MP4/WebM in /public/media). */
  showreel: {
    src: "[/media/showreel.mp4]",
    poster: "[/media/showreel-poster.webp]",
  },

  founder: {
    name: "[Founder Name]",
    role: "Founder & CEO",
    photo: "[/images/founder.webp]",
    linkedin: "[https://www.linkedin.com/in/your-profile]",
    story: [
      "[Line 1 — where the founder worked before and what they saw go wrong with agencies.]",
      "[Line 2 — why they started AcrossMedia and what they promise every client.]",
    ],
    quote: "We don't chase followers. We build brands people actually want to follow.",
  },

  acrossAds: {
    name: "AcrossAds",
    url: "[https://acrossads.in]", // keep bracketed until the real domain is live
    blurb:
      "Our sister company AcrossAds builds AI tools that launch, test and optimise ad campaigns — so the creative we make reaches the right people faster.",
  },

  /** Only add badges you have actually earned, e.g. Meta Business Partner, Google Partner. */
  partnerBadges: [] as { name: string; image: string; href?: string }[],

  /** Open roles — the "We're hiring" link only appears when this has entries. */
  careers: {
    roles: [] as { title: string; type: string; location: string; description: string }[],
  },
} as const;

export function whatsappHref(message: string = site.whatsapp.message) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function telHref() {
  return `tel:${site.phone.e164}`;
}

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
