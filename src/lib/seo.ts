import type { Metadata } from "next";
import { site, absoluteUrl } from "@/data/site";
import { isFilled } from "@/lib/placeholder";
import type { Faq } from "@/data/services";

/** Strip [BRACKETED] tokens from text used in meta tags / structured data. */
export function clean(text: string) {
  return text.replace(/\s*\[[^\]]+\]\s*/g, " ").replace(/\s{2,}/g, " ").trim();
}

export function ogImage(title: string, eyebrow = "AcrossMedia") {
  return `/og?title=${encodeURIComponent(clean(title))}&eyebrow=${encodeURIComponent(eyebrow)}`;
}

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  ogTitle?: string;
  eyebrow?: string;
  noindex?: boolean;
}): Metadata {
  const title = clean(opts.title);
  const description = clean(opts.description);
  const image = ogImage(opts.ogTitle ?? title, opts.eyebrow);
  return {
    title,
    description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      url: opts.path,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
  };
}

/* ---------------- JSON-LD ---------------- */

const ORG_ID = `${site.url}/#organization`;
const BIZ_ID = `${site.url}/#localbusiness`;

export function organizationSchema() {
  const sameAs = site.socials.map((s) => s.href).filter(isFilled);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    ...(isFilled(site.legalName) && { legalName: site.legalName }),
    url: site.url,
    logo: absoluteUrl("/icon-512.png"),
    email: site.email,
    ...(isFilled(site.phone.e164) && { telephone: site.phone.e164 }),
    ...(isFilled(site.foundedYear) && { foundingDate: site.foundedYear }),
    ...(isFilled(site.founder.name) && { founder: { "@type": "Person", name: site.founder.name } }),
    sameAs,
  };
}

export function localBusinessSchema() {
  const a = site.address;
  const hasAddress = isFilled(a);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": BIZ_ID,
    name: site.name,
    description: site.description,
    url: site.url,
    image: absoluteUrl("/icon-512.png"),
    parentOrganization: { "@id": ORG_ID },
    email: site.email,
    priceRange: "₹₹",
    ...(isFilled(site.phone.e164) && { telephone: site.phone.e164 }),
    ...(hasAddress && {
      address: {
        "@type": "PostalAddress",
        streetAddress: a.street,
        addressLocality: a.locality,
        addressRegion: a.region,
        postalCode: a.postalCode,
        addressCountry: a.country,
      },
    }),
    ...(isFilled(site.mapsUrl) && { hasMap: site.mapsUrl }),
    ...(isFilled(site.city) && { areaServed: [site.city, "India"] }),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.days,
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    ...(isFilled(site.google.rating) &&
      isFilled(site.google.reviewCount) && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: site.google.rating,
          reviewCount: site.google.reviewCount,
        },
      }),
  };
}

/** FAQPage — only answered, filled FAQs are included. */
export function faqSchema(faqs: Faq[]) {
  const items = faqs.filter(isFilled);
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": BIZ_ID },
    areaServed: "IN",
  };
}
