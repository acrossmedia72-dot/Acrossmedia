import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/data/proof";
import { getIndustry } from "@/data/industries";
import { services } from "@/data/services";
import { Section, CtaPair } from "@/components/ui";
import { Media } from "@/components/Media";
import { ArrowRight } from "@/components/Icons";
import { pageMeta, clean } from "@/lib/seo";
import { canShow, isFilled, Ph, visible } from "@/lib/placeholder";

export const dynamicParams = false;

export function generateStaticParams() {
  return visible(caseStudies).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return pageMeta({
    title: `${clean(cs.client)} case study — ${clean(cs.headline)}`,
    description: clean(`${cs.summary} ${cs.headline}.`),
    path: `/work/${cs.slug}`,
    ogTitle: cs.headline,
    eyebrow: "Case study",
  });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const cs = getCaseStudy((await params).slug);
  if (!cs || !canShow(cs)) notFound();

  const industry = getIndustry(cs.industry);
  const list = visible(caseStudies);
  const next = list[(list.findIndex((c) => c.slug === cs.slug) + 1) % list.length];
  const serviceLinks = cs.services.map((slug) => services.find((s) => s.slug === slug)!).filter(Boolean);

  return (
    <article>
      {/* Header: client + industry + services */}
      <header className="relative overflow-hidden pb-12 pt-32 md:pt-40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(60%_60%_at_70%_0%,rgb(30_79_216/0.3),transparent_70%)]" />
        <div className="container-x relative">
          <Link href="/how-we-work" className="text-sm text-mute hover:text-white">← How we work</Link>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="relative h-10 w-36">
              <Media src={cs.logo} alt={cs.client} label={cs.client} sizes="144px" className="!object-contain object-left" />
            </div>
            <span className="rounded-full border border-line-strong px-3 py-1 text-xs text-mute">{industry?.name}</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.06] md:text-6xl">
            <Ph>{cs.headline}</Ph>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-mute"><Ph>{cs.summary}</Ph></p>
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
            <div>
              <dt className="text-mute-2">Client</dt>
              <dd className="mt-1 font-semibold"><Ph>{cs.client}</Ph></dd>
            </div>
            <div>
              <dt className="text-mute-2">Industry</dt>
              <dd className="mt-1 font-semibold">{industry?.name}</dd>
            </div>
            <div>
              <dt className="text-mute-2">Services</dt>
              <dd className="mt-1 flex flex-wrap gap-x-3 font-semibold">
                {serviceLinks.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="text-sky hover:underline">{s.name}</Link>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="container-x">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[1.5rem] bg-ink-3">
          <Media src={cs.cover} alt={cs.coverAlt} label={`Cover image: ${cs.cover}`} sizes="100vw" priority />
        </div>
      </div>

      {/* Challenge → Strategy → Execution */}
      <Section labelledBy="cs-challenge">
        <div className="grid gap-12 lg:grid-cols-[0.35fr_0.65fr]">
          <h2 id="cs-challenge" className="text-2xl font-semibold">The challenge</h2>
          <p className="text-lg leading-relaxed text-mute"><Ph>{cs.challenge}</Ph></p>

          <h2 className="text-2xl font-semibold">Our strategy</h2>
          <ul className="space-y-3 text-lg text-mute">
            {visible(cs.strategy).map((s) => (
              <li key={s} className="flex gap-3"><span className="text-sky">→</span><Ph>{s}</Ph></li>
            ))}
          </ul>

          <h2 className="text-2xl font-semibold">What we executed</h2>
          <ul className="space-y-3 text-lg text-mute">
            {visible(cs.executed).map((s) => (
              <li key={s} className="flex gap-3"><span className="text-sky">✓</span><Ph>{s}</Ph></li>
            ))}
          </ul>
        </div>

        {visible(cs.creatives).length > 0 && (
          <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3" aria-label="Creative samples">
            {visible(cs.creatives).map((c) => (
              <li key={c.src} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-3">
                <Media src={c.src} alt={c.alt} label={c.src} sizes="(min-width:768px) 33vw, 50vw" />
              </li>
            ))}
          </ul>
        )}
      </Section>

      {/* Results */}
      <section aria-labelledby="cs-results" className="border-y border-line bg-[linear-gradient(180deg,#111634,#0A0A0F)] py-16 md:py-20">
        <div className="container-x">
          <h2 id="cs-results" className="text-2xl font-semibold">Results</h2>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {visible(cs.results).map((r) => (
              <li key={r.label} className="card p-6">
                <p className="text-sm text-mute">{r.label}</p>
                <p className="mt-2 text-4xl font-semibold"><Ph>{r.value}</Ph></p>
                {r.before && r.after && (
                  <p className="mt-3 text-sm text-mute">
                    <Ph>{r.before}</Ph> → <span className="text-white"><Ph>{r.after}</Ph></span>
                  </p>
                )}
                <p className="mt-1 text-xs text-mute-2">Over <Ph>{r.timeframe}</Ph></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {cs.testimonial && canShow(cs.testimonial) && (
        <Section>
          <figure className="mx-auto max-w-3xl text-center">
            <blockquote className="text-2xl font-medium leading-snug md:text-3xl">“<Ph>{cs.testimonial.quote}</Ph>”</blockquote>
            <figcaption className="mt-6 text-mute">
              <strong className="text-white"><Ph>{cs.testimonial.name}</Ph></strong> · <Ph>{cs.testimonial.role}</Ph>
            </figcaption>
          </figure>
        </Section>
      )}

      <Section className="!pt-4">
        <div className="card bg-[radial-gradient(70%_90%_at_100%_0%,rgb(30_79_216/0.3),transparent_60%)] p-8 md:p-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Want results like this?</h2>
          <p className="mt-3 max-w-xl text-lg text-mute">Get a free audit and we&apos;ll show you where the same approach could work for your brand.</p>
          <CtaPair location={`case_${cs.slug}`} className="mt-8" />
        </div>
        {next && next.slug !== cs.slug && (
          <Link href={`/work/${next.slug}`} className="group mt-10 flex items-center justify-between gap-6 border-t border-line pt-8">
            <span>
              <span className="block text-sm text-mute">Next case study</span>
              <span className="mt-1 block text-xl font-semibold md:text-2xl">
                {isFilled(next.client) ? next.client : <Ph>{next.client}</Ph>} — <Ph>{next.headline}</Ph>
              </span>
            </span>
            <ArrowRight className="h-6 w-6 shrink-0 text-sky transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </Section>
    </article>
  );
}
