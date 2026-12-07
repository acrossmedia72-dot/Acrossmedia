import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  LogoStrip,
  ServicesGrid,
  FeaturedCaseStudies,
  CreativeStrip,
  ProcessTimeline,
  ResultsBand,
  IndustriesGrid,
  Testimonials,
  Founder,
  PricingTeaser,
  WhoFor,
  FaqList,
} from "@/components/sections";
import { FinalCta } from "@/components/FinalCta";
import { homeFaqs } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { site } from "@/data/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: "AcrossMedia — Social Media, Content & Ads Agency in India",
    description: site.description,
    path: "/",
    ogTitle: "Social, content & ads that turn scrolls into sales.",
  }),
  title: { absolute: "AcrossMedia — Social Media, Content & Ads Agency in India" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <ServicesGrid />
      <FeaturedCaseStudies />
      <CreativeStrip />
      <ProcessTimeline />
      <ResultsBand />
      <IndustriesGrid />
      <Testimonials />
      <Founder />
      <PricingTeaser />
      <WhoFor />
      <FaqList faqs={homeFaqs} className="bg-ink-2" />
      <FinalCta />
    </>
  );
}
