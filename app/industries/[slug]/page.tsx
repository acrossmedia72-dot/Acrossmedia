import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { industries, getIndustry } from "@/data/industries";
import { services } from "@/data/services";
import { caseStudies } from "@/data/proof";
import { PageHero, Section, SectionHeader, CtaPair } from "@/components/ui";
import { CaseStudyCard, FaqList } from "@/components/sections";
import { FinalCta } from "@/components/FinalCta";
import { ArrowRight, serviceIcon } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { visible } from "@/lib/placeholder";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const ind = getIndustry((await params).slug);
  if (!ind) return {};
  return pageMeta({
    title: ind.metaTitle,
    description: ind.metaDescription,
    path: `/industries/${ind.slug}`,
    ogTitle: ind.hero.title,
    eyebrow: ind.name,
  });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = getIndustry((await params).slug);
  if (!ind) notFound();

  const related = visible(caseStudies.filter((c) => c.industry === ind.slug)).slice(0, 3);
  const relatedServices = ind.services.map((slug) => services.find((s) => s.slug === slug)!).filter(Boolean);

  return (
    <>
      <PageHero eyebrow={`Industries · ${ind.name}`} title={ind.hero.title} sub={ind.hero.sub}>
        <CtaPair location={`industry_${ind.slug}_hero`} />
      </PageHero>

      <Section labelledBy="ind-challenges" className="bg-ink-2">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-4">What we hear</p>
            <h2 id="ind-challenges" className="text-3xl font-semibold md:text-4xl">Sound familiar?</h2>
          </div>
          <ul className="grid gap-4">
            {ind.challenges.map((c) => (
              <li key={c} className="card p-5 text-lg">{c}</li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="ind-what">
        <SectionHeader id="ind-what" eyebrow="What we do" title={`How we grow ${ind.name.toLowerCase()} brands.`} />
        <ul className="grid gap-4 md:grid-cols-2">
          {ind.whatWeDo.map((w) => (
            <li key={w.title} className="card p-7">
              <h3 className="text-xl font-semibold">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-mute">{w.desc}</p>
            </li>
          ))}
        </ul>
        <p className="mb-4 mt-12 text-sm font-semibold text-mute">Services we use most for {ind.name}</p>
        <ul className="flex flex-wrap gap-3">
          {relatedServices.map((s) => {
            const Icon = serviceIcon[s.icon];
            return (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm hover:border-sky">
                  <Icon className="h-4 w-4 text-sky" /> {s.name} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {related.length > 0 && (
        <Section labelledBy="ind-cases" className="bg-ink-2">
          <SectionHeader id="ind-cases" eyebrow="Proof" title={`${ind.name} results.`} />
          <ul className="grid gap-5 md:grid-cols-3">
            {related.map((cs) => (
              <li key={cs.slug}><CaseStudyCard cs={cs} /></li>
            ))}
          </ul>
        </Section>
      )}

      <FaqList faqs={ind.faqs} title={`${ind.name} FAQs.`} id="ind-faq" />
      <FinalCta title={`Get a free audit for your ${ind.name.toLowerCase()} brand.`} location={`industry_${ind.slug}`} />
    </>
  );
}
