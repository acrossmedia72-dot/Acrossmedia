import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, getService } from "@/data/services";
import { getCaseStudy } from "@/data/proof";
import { PageHero, Section, SectionHeader, CtaPair, CheckList, JsonLd } from "@/components/ui";
import { CaseStudyCard, FaqList, ProcessTimeline } from "@/components/sections";
import { Cross, serviceIcon } from "@/components/Icons";
import { pageMeta, serviceSchema } from "@/lib/seo";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { canShow } from "@/lib/placeholder";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    ogTitle: s.hero.title,
    eyebrow: s.name,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const Icon = serviceIcon[s.icon];
  const contactHref = `/contact?service=${s.slug}#enquiry`;
  const related = s.relatedCaseStudy ? getCaseStudy(s.relatedCaseStudy) : undefined;
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero eyebrow={s.name} title={s.hero.title} sub={s.hero.sub} aside={ServiceShowcase({ showcase: s.showcase })}>
        <CtaPair location={`service_${s.slug}_hero`} primaryLabel="Get a quote for this" primaryHref={contactHref} />
      </PageHero>

      {/* Problem */}
      <Section labelledBy="problem-title" className="bg-ink-2">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <p className="eyebrow mb-4">The problem</p>
            <h2 id="problem-title" className="text-3xl font-semibold md:text-4xl">{s.problem.title}</h2>
            <p className="mt-5 text-lg leading-relaxed text-mute">{s.problem.body}</p>
          </div>
          <ul className="space-y-4 self-center">
            {s.problem.points.map((p) => (
              <li key={p} className="card flex items-center gap-4 p-5">
                <Cross className="h-5 w-5 shrink-0 text-red-300" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What's included + deliverables */}
      <Section labelledBy="included-title">
        <SectionHeader id="included-title" eyebrow="What's included" title={`Everything you need, handled by one team.`} />
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {s.included.map((item) => (
              <li key={item.title} className="card p-6">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{item.desc}</p>
              </li>
            ))}
          </ul>
          <aside className="card h-fit bg-[radial-gradient(90%_80%_at_100%_0%,rgb(30_79_216/0.25),transparent_60%)] p-7" aria-labelledby="deliverables-title">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-royal/20 text-sky">
              <Icon className="h-6 w-6" />
            </span>
            <h3 id="deliverables-title" className="mt-5 text-xl font-semibold">{s.deliverablesTitle}</h3>
            <div className="mt-5">
              <CheckList items={s.deliverables} />
            </div>
            <p className="mt-6 text-sm text-mute-2">Every plan is tailored — we&apos;ll confirm exact numbers in your proposal.</p>
          </aside>
        </div>
      </Section>

      <ProcessTimeline
        title="How it works."
        steps={s.process.map((p, i) => ({ ...p, when: `Step ${i + 1}` }))}
      />

      {/* Related case study */}
      {related && canShow(related) && (
        <Section labelledBy="related-title" className="bg-ink-2">
          <SectionHeader id="related-title" eyebrow="Proof" title="See it in action." />
          <div className="max-w-md">
            <CaseStudyCard cs={related} />
          </div>
        </Section>
      )}

      <FaqList faqs={s.faqs} title={`${s.name}: your questions.`} id="service-faq-title" />

      {/* CTA */}
      <Section labelledBy="service-cta-title" className="pt-0 md:pt-0">
        <div className="card bg-[radial-gradient(70%_90%_at_100%_0%,rgb(30_79_216/0.3),transparent_60%)] p-8 md:p-12">
          <h2 id="service-cta-title" className="max-w-2xl text-3xl font-semibold md:text-4xl">
            Ready to talk about {s.name.toLowerCase()}?
          </h2>
          <p className="mt-4 max-w-xl text-lg text-mute">Tell us where you are today. We&apos;ll reply with an honest plan and a quote.</p>
          <CtaPair location={`service_${s.slug}_footer`} primaryLabel="Get a quote for this" primaryHref={contactHref} className="mt-8" />
        </div>
        <nav aria-label="Other services" className="mt-12">
          <p className="mb-4 text-sm font-semibold text-mute">Other services</p>
          <ul className="flex flex-wrap gap-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-5 text-sm hover:border-sky">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <JsonLd data={serviceSchema(s.name, s.metaDescription, `/services/${s.slug}`)} />
    </>
  );
}
