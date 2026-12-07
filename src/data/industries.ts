import type { Faq, Service } from "./services";

export type Industry = {
  slug: "fashion" | "real-estate" | "food-and-beverage" | "d2c" | "b2b";
  name: string;
  line: string;
  metaTitle: string;
  metaDescription: string;
  hero: { title: string; sub: string };
  challenges: string[];
  whatWeDo: { title: string; desc: string }[];
  services: Service["slug"][];
  faqs: Faq[];
};

export const industries: Industry[] = [
  {
    slug: "fashion",
    name: "Fashion",
    line: "Drop campaigns, lookbooks and reels that sell out collections.",
    metaTitle: "Social Media & Ads for Fashion Brands",
    metaDescription:
      "Launch content, reels and Meta ads for fashion and apparel brands — built to sell drops and grow repeat customers.",
    hero: {
      title: "Sell out drops, not just collect likes.",
      sub: "Launch content, styling reels and ads that turn your collections into sales — made by one in-house team.",
    },
    challenges: [
      "Every drop needs fresh content, fast",
      "Rising ad costs eat into margins",
      "Followers who like, but don't buy",
    ],
    whatWeDo: [
      { title: "Drop playbooks", desc: "Teasers, launch day and sell-through content planned as one campaign." },
      { title: "Styling & try-on reels", desc: "Short videos that show fit, fabric and how to wear it." },
      { title: "Catalogue & retargeting ads", desc: "Ads that bring browsers back to the products they viewed." },
      { title: "Creator collaborations", desc: "Briefing and managing creators who match your brand." },
    ],
    services: ["content-creation", "performance-marketing", "social-media-management"],
    faqs: [
      {
        q: "Can you shoot product and on-model content?",
        a: "Yes. We plan shoots around your collection calendar and deliver product, on-model and short-form video from the same shoot day.",
      },
      {
        q: "Do you work with Shopify stores?",
        a: "Yes. We set up tracking on Shopify and run catalogue ads directly from your product feed.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    line: "Site-visit leads from Meta and Google, plus walkthroughs that build trust.",
    metaTitle: "Real Estate Lead Generation & Social Media",
    metaDescription:
      "Lead generation for real estate developers and brokers — Meta and Google ads, project walkthrough videos, landing pages and lead qualification.",
    hero: {
      title: "Qualified site-visit leads, not junk enquiries.",
      sub: "Project films, landing pages and Meta and Google campaigns that bring in buyers who are ready to visit.",
    },
    challenges: [
      "Lots of leads, few genuine buyers",
      "Long decision cycles that need trust",
      "Every project launch starts from scratch",
    ],
    whatWeDo: [
      { title: "Lead-gen campaigns", desc: "Meta and Google ads with qualifying questions to filter out time-wasters." },
      { title: "Walkthrough & drone content", desc: "Videos that show the project, location and lifestyle honestly." },
      { title: "Project landing pages", desc: "Fast pages with floor plans, pricing ranges and a clear enquiry form." },
      { title: "Lead handover", desc: "Leads sent instantly to your sales team on WhatsApp or your CRM." },
    ],
    services: ["performance-marketing", "content-creation", "website-creation"],
    faqs: [
      {
        q: "How do you improve lead quality?",
        a: "We add qualifying questions to forms, use high-intent audiences and optimise campaigns towards site visits, not just form fills.",
      },
      {
        q: "Can leads go straight to our sales team?",
        a: "Yes. We connect your forms to WhatsApp, email or your CRM so your team can call new leads within minutes.",
      },
    ],
  },
  {
    slug: "food-and-beverage",
    name: "Food & Beverage",
    line: "Crave-worthy reels and local ads that fill tables and lift orders.",
    metaTitle: "Social Media Marketing for Restaurants & Food Brands",
    metaDescription:
      "Reels, food shoots and local ads for restaurants, cafés, cloud kitchens and packaged food brands — built to drive footfall and orders.",
    hero: {
      title: "Fill tables and lift orders, week after week.",
      sub: "Food shoots, reels and local ads that make people hungry — and tell them exactly where to order.",
    },
    challenges: [
      "Slow weekdays and unpredictable footfall",
      "Food content that doesn't look as good as it tastes",
      "Heavy reliance on delivery-app commissions",
    ],
    whatWeDo: [
      { title: "Food shoots & reels", desc: "Close-ups, kitchen stories and behind-the-scenes that make food crave-worthy." },
      { title: "Local ads", desc: "Ads targeted to people near your outlets, timed for meal hours." },
      { title: "Offers & launches", desc: "Menu launches, festive specials and weekday offers planned in advance." },
      { title: "Direct ordering", desc: "Pushing customers to order direct, so you keep more of every bill." },
    ],
    services: ["content-creation", "social-media-management", "performance-marketing"],
    faqs: [
      {
        q: "Do you work with single outlets as well as chains?",
        a: "Yes. We plan content and ads around each outlet's location, and scale the same system across multiple outlets.",
      },
      {
        q: "Can you shoot in our kitchen during service?",
        a: "We schedule shoots around your quieter hours so the kitchen runs normally.",
      },
    ],
  },
  {
    slug: "d2c",
    name: "D2C",
    line: "Full-funnel content and ads that lower CAC and grow repeat orders.",
    metaTitle: "D2C Growth Agency — Content & Performance Marketing",
    metaDescription:
      "Full-funnel growth for D2C brands — UGC-style creative, Meta and Google ads, landing pages and retention content that lower CAC and lift repeat orders.",
    hero: {
      title: "Lower your cost per customer. Grow repeat orders.",
      sub: "Creative, ads and landing pages built as one funnel, so every rupee you spend is easier to track and scale.",
    },
    challenges: [
      "Customer acquisition costs keep climbing",
      "Ad creative burns out within weeks",
      "One-time buyers who never come back",
    ],
    whatWeDo: [
      { title: "UGC-style creative", desc: "Testimonial, demo and unboxing videos made for paid social." },
      { title: "Full-funnel ads", desc: "Prospecting, retargeting and retention campaigns on Meta and Google." },
      { title: "Landing page fixes", desc: "Product pages and offers improved to convert more of your traffic." },
      { title: "Weekly testing", desc: "New hooks and formats tested every week; budget follows the winners." },
    ],
    services: ["performance-marketing", "content-creation", "website-creation"],
    faqs: [
      {
        q: "Which metrics do you optimise for?",
        a: "Cost per acquisition, ROAS and contribution after ad spend — agreed with you at the start, and tracked on a live dashboard.",
      },
      {
        q: "Do you need access to our store?",
        a: "We need access to set up tracking and product feeds. You stay the owner of every account.",
      },
    ],
  },
  {
    slug: "b2b",
    name: "B2B",
    line: "LinkedIn and Google programmes that bring in qualified demos.",
    metaTitle: "B2B Marketing Agency — LinkedIn & Lead Generation",
    metaDescription:
      "B2B lead generation with LinkedIn content, founder-led social, Google Ads and landing pages — built to book qualified demos and sales calls.",
    hero: {
      title: "More qualified demos from the right companies.",
      sub: "Founder-led content, LinkedIn and Google campaigns and landing pages that turn interest into booked calls.",
    },
    challenges: [
      "Long sales cycles with many decision makers",
      "Content that sounds like every competitor",
      "Leads that never turn into sales calls",
    ],
    whatWeDo: [
      { title: "Founder-led content", desc: "LinkedIn posts and short videos that build trust in your expertise." },
      { title: "Lead-gen campaigns", desc: "LinkedIn and Google campaigns aimed at the job titles that buy." },
      { title: "Demo landing pages", desc: "Clear pages with proof, pricing cues and an easy booking flow." },
      { title: "Sales hand-off", desc: "Leads routed to your CRM with the context your team needs." },
    ],
    services: ["social-media-management", "performance-marketing", "website-creation"],
    faqs: [
      {
        q: "Do you write founder content in our voice?",
        a: "Yes. We interview you regularly and turn your thinking into posts and short videos, which you approve before they go out.",
      },
      {
        q: "Do you run LinkedIn Ads?",
        a: "Yes, alongside Google Search for high-intent demand. We'll recommend the mix based on your deal size and audience.",
      },
    ],
  },
];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
