import Link from "next/link";
import Image from "next/image";
import { services, engagementModels } from "@/data/services";
import { industries, getIndustry } from "@/data/industries";
import { clients, caseStudies, creatives, testimonials, videoTestimonial, type CaseStudy } from "@/data/proof";
import { stats, statsFootnote } from "@/data/stats";
import { site } from "@/data/site";
import { processSteps, whoFor } from "@/data/content";
import type { Faq } from "@/data/services";
import { Media } from "./Media";
import { ArrowRight, ArrowUpRight, Check, Cross, LinkedIn, serviceIcon, Play } from "./Icons";
import { Section, SectionHeader, CtaPair, ButtonLink, JsonLd, AUDIT_HREF } from "./ui";
import { canShow, isFilled, Ph, visible } from "@/lib/placeholder";
import { faqSchema } from "@/lib/seo";

const serviceName = (slug: string) => services.find((s) => s.slug === slug)?.name ?? slug;

/* ------------------------------------------------------------------ */
/* 2. Client logo strip                                                */
/* ------------------------------------------------------------------ */
export function LogoStrip() {
  const items = visible(clients);
  if (items.length === 0) return null;

  const Logos = ({ duplicate = false }: { duplicate?: boolean }) => (
    <ul
      className="flex shrink-0 items-center gap-14 pr-14"
      aria-hidden={duplicate || undefined}
      data-duplicate={duplicate || undefined}
      {...(duplicate ? { "data-nosnippet": true } : {})}
    >
      {items.map((c) => (
        <li key={c.name} className="relative h-12 w-32 shrink-0">
          {isFilled(c.logo) ? (
            <Image
              src={c.logo}
              alt={duplicate ? "" : c.name}
              fill
              sizes="128px"
              className="object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
            />
          ) : (
            <span className="ph-box h-full w-full">{c.name}</span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="clients-title" className="border-y border-line py-12">
      <div className="container-x">
        <h2 id="clients-title" className="mb-8 text-center text-sm font-semibold uppercase tracking-[0.16em] text-mute">
          Brands we&apos;ve grown
        </h2>
      </div>
      <div className="marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex w-max">
          <Logos />
          <Logos duplicate />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Services                                                         */
/* ------------------------------------------------------------------ */
export function ServicesGrid({ withHeader = true }: { withHeader?: boolean }) {
  return (
    <Section labelledBy={withHeader ? "services-title" : undefined}>
      {withHeader && (
        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">What we do</p>
            <h2 id="services-title" className="text-3xl font-semibold leading-[1.1] md:text-[2.5rem]">
              One team, from scroll to sale.
            </h2>
          </div>
          <ButtonLink href="/services" variant="secondary" className="self-start md:self-auto">All services</ButtonLink>
        </div>
      )}
      <ul className="grid gap-4 md:grid-cols-2">
        {services.map((s) => {
          const Icon = serviceIcon[s.icon];
          return (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="card group flex h-full flex-col p-7 transition-colors hover:border-sky/50 hover:bg-white/[0.04] md:p-8"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-royal/20 text-sky">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-2xl font-semibold">{s.name}</h3>
                <p className="mt-2 text-mute">{s.outcome}</p>
                <ul className="mt-5 space-y-2 text-sm text-mute">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-sky" />
                      {b}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-sky">
                  Explore {s.name.toLowerCase()}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <CtaPair location="services" className="mt-10" />
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Case study cards                                                 */
/* ------------------------------------------------------------------ */
export function CaseStudyCard({ cs }: { cs: CaseStudy }) {
  const industry = getIndustry(cs.industry);
  return (
    <Link
      href={`/work/${cs.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-sky/50"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-3">
        <Media src={cs.cover} alt={cs.coverAlt} label={`Cover: ${cs.cover}`} className="transition-transform duration-500 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="relative h-8 w-28">
            <Media src={cs.logo} alt={cs.client} label={cs.client} fill sizes="112px" className="!object-contain object-left" />
          </div>
          <span className="rounded-full border border-line-strong px-3 py-1 text-xs text-mute">{industry?.name}</span>
        </div>
        <h3 className="mt-5 text-xl font-semibold leading-snug">
          <Ph>{cs.headline}</Ph>
        </h3>
        <p className="mt-3 text-sm text-mute">{cs.services.map(serviceName).join(" · ")}</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-sky">
          Read case study <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export function FeaturedCaseStudies() {
  const items = visible(caseStudies.filter((c) => c.featured)).slice(0, 3);
  if (items.length === 0) return null;
  return (
    <Section labelledBy="cases-title" className="bg-ink-2">
      <SectionHeader
        id="cases-title"
        eyebrow="Case studies"
        title="Real results for real brands."
        intro="What we changed, what we made and what happened next — with numbers and timeframes."
      />
      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((cs) => (
          <li key={cs.slug}>
            <CaseStudyCard cs={cs} />
          </li>
        ))}
      </ul>
      <CtaPair location="case_studies" className="mt-10" />
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Creative strip (max 6)                                           */
/* ------------------------------------------------------------------ */
export function CreativeStrip() {
  const items = visible(creatives).slice(0, 6);
  if (items.length === 0) return null;
  return (
    <Section labelledBy="creative-title">
      <SectionHeader
        id="creative-title"
        eyebrow="Creative"
        title="Content that stops the scroll."
        action={<ButtonLink href="/services/content-creation" variant="secondary">Content creation</ButtonLink>}
      />
      <ul
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0"
        aria-label="Recent reels and posts — scroll horizontally"
        tabIndex={0}
      >
        {items.map((c, i) => (
          <li key={i} className="w-[68%] shrink-0 snap-start sm:w-[40%] lg:w-[calc((100%-5rem)/6*1.4)]">
            <figure>
              <div className={`relative overflow-hidden rounded-2xl bg-ink-3 ${c.kind === "reel" ? "aspect-[9/16]" : "aspect-[4/5]"}`}>
                <Media src={c.src} alt={c.alt} label={`${c.kind}: ${c.src}`} sizes="(min-width:1024px) 20vw, 60vw" />
                {c.kind === "reel" && isFilled(c.src) && (
                  <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-ink/70" aria-hidden="true">
                    <Play className="ml-0.5 h-3.5 w-3.5" />
                  </span>
                )}
              </div>
              <figcaption className="mt-3 text-sm text-mute">
                <Ph>{c.client}</Ph> · {getIndustry(c.industry)?.name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. How we work                                                      */
/* ------------------------------------------------------------------ */
export function ProcessTimeline({ steps = processSteps, title = "From first call to first results in weeks, not months." }: { steps?: { title: string; when?: string; desc: string }[]; title?: string }) {
  return (
    <Section labelledBy="process-title">
      <SectionHeader id="process-title" eyebrow="How we work" title={title} />
      <ol className="relative grid gap-8 md:grid-cols-5 md:gap-5">
        <span aria-hidden="true" className="absolute left-[1.1rem] top-2 h-[calc(100%-1rem)] w-px bg-line-strong md:left-0 md:top-[1.1rem] md:h-px md:w-full" />
        {steps.map((s, i) => (
          <li key={s.title} className="relative pl-12 md:pl-0 md:pt-12">
            <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full border border-sky/40 bg-ink text-sm font-semibold text-sky">
              {i + 1}
            </span>
            {s.when && <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sky">{s.when}</p>}
            <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-mute">{s.desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Results band — the ONLY place stats render (from /data/stats.ts) */
/* ------------------------------------------------------------------ */
export function ResultsBand() {
  const items = visible(stats);
  if (items.length === 0) return null;
  const showFootnote = canShow(statsFootnote);
  const single = items.length === 1;
  const cols = items.length >= 4 ? "md:grid-cols-4" : items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section aria-labelledby="results-title" className="border-y border-line bg-[linear-gradient(180deg,#111634,#0A0A0F)] py-16 md:py-20">
      <div className="container-x">
        {single ? (
          <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="results-title" className="eyebrow mb-4">Results</h2>
              <p className="text-6xl font-semibold tracking-tight md:text-8xl">
                <Ph>{items[0]!.value}</Ph>
              </p>
              <p className="mt-3 text-xl font-semibold">{items[0]!.label}</p>
              {items[0]!.note && <p className="mt-1 text-mute">{items[0]!.note}</p>}
            </div>
            <CtaPair location="results" />
          </div>
        ) : (
          <>
            <h2 id="results-title" className="sr-only">Results so far</h2>
            <dl className={`grid grid-cols-2 gap-y-10 ${cols}`}>
              {items.map((s) => (
                <div key={s.id} className="border-l border-line-strong pl-5">
                  <dt className="text-sm text-mute">{s.label}</dt>
                  <dd className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
                    <Ph>{s.value}</Ph>
                    {showFootnote && <sup className="ml-0.5 text-base text-sky">*</sup>}
                  </dd>
                  {s.note && <dd className="mt-2 text-xs text-mute-2">{s.note}</dd>}
                </div>
              ))}
            </dl>
            {showFootnote && (
              <p className="mt-10 text-xs text-mute-2">
                * <Ph>{statsFootnote}</Ph>
              </p>
            )}
            <CtaPair location="results" className="mt-10" />
          </>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Industries                                                       */
/* ------------------------------------------------------------------ */
export function IndustriesGrid() {
  return (
    <Section labelledBy="industries-title">
      <SectionHeader id="industries-title" eyebrow="Industries" title="We know your market." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {industries.map((ind) => (
          <li key={ind.slug}>
            <Link
              href={`/industries/${ind.slug}`}
              className="card group flex h-full flex-col p-6 transition-colors hover:border-sky/50"
            >
              <h3 className="text-lg font-semibold">{ind.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{ind.line}</p>
              <ArrowUpRight className="mt-auto h-5 w-5 pt-0 text-sky transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. Testimonials — real only                                        */
/* ------------------------------------------------------------------ */
export function Testimonials() {
  const items = visible(testimonials);
  const video = canShow(videoTestimonial.embedUrl) ? videoTestimonial : null;
  if (items.length === 0 && !video) return null;
  return (
    <Section labelledBy="testimonials-title" className="bg-ink-2">
      <SectionHeader id="testimonials-title" eyebrow="Testimonials" title="What our clients say." />
      {video && (
        <div className="relative mx-auto mb-8 aspect-video max-w-3xl overflow-hidden rounded-2xl border border-line bg-ink-3">
          {isFilled(video.embedUrl) ? (
            <iframe
              src={video.embedUrl}
              title={video.title}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <span className="ph-box absolute inset-0">Video testimonial (optional): {video.embedUrl}</span>
          )}
        </div>
      )}
      <ul className="grid gap-5 md:grid-cols-3">
        {items.map((t, i) => (
          <li key={i} className="card flex flex-col p-7">
            <p className="rounded-full bg-royal/15 px-3 py-1 text-xs font-semibold text-sky self-start">
              <Ph>{t.result}</Ph>
            </p>
            <blockquote className="mt-5 flex-1 text-lg leading-relaxed">
              “<Ph>{t.quote}</Ph>”
            </blockquote>
            <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-ink-3">
                <Media src={t.photo} alt={t.name} label="Photo" sizes="48px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold"><Ph>{t.name}</Ph></p>
                <p className="text-sm text-mute">
                  <Ph>{t.role}</Ph>, <Ph>{t.company}</Ph>
                </p>
              </div>
              <div className="relative h-8 w-16 shrink-0">
                <Media src={t.logo} alt={t.company} label="Logo" sizes="64px" className="!object-contain" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. Founder                                                         */
/* ------------------------------------------------------------------ */
export function Founder({ linkToAbout = true }: { linkToAbout?: boolean }) {
  const f = site.founder;
  if (!canShow(f.name) || !canShow(f.photo)) return null;
  return (
    <Section labelledBy="founder-title">
      <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.5rem] bg-ink-3">
          <Media src={f.photo} alt={`${f.name}, ${f.role} of AcrossMedia`} label={`Founder photo: ${f.photo}`} sizes="(min-width:768px) 30vw, 90vw" />
        </div>
        <div>
          <p className="eyebrow mb-4">Meet the founder</p>
          <h2 id="founder-title" className="text-3xl font-semibold md:text-4xl">
            <Ph>{f.name}</Ph>
          </h2>
          <p className="mt-1 text-mute">{f.role}</p>
          <div className="mt-6 space-y-3 text-lg leading-relaxed text-mute">
            {visible(f.story).map((line) => (
              <p key={line}><Ph>{line}</Ph></p>
            ))}
          </div>
          <blockquote className="mt-8 border-l-2 border-sky pl-5 text-xl font-medium leading-snug md:text-2xl">
            “{f.quote}”
          </blockquote>
          <div className="mt-8 flex flex-wrap gap-3">
            {canShow(f.linkedin) && (
              <a
                href={f.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-semibold hover:border-white/40"
              >
                <LinkedIn className="h-4 w-4 text-sky" /> Connect on LinkedIn
              </a>
            )}
            {linkToAbout && <ButtonLink href="/about" variant="secondary">Our story</ButtonLink>}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. Engagement models / pricing teaser                              */
/* ------------------------------------------------------------------ */
export function PricingTeaser() {
  return (
    <section aria-labelledby="pricing-title" className="py-6">
      <div className="container-x">
        <div className="card flex flex-col gap-8 bg-[radial-gradient(80%_120%_at_100%_0%,rgb(30_79_216/0.25),transparent_60%)] p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <p className="eyebrow mb-3">Ways to work with us</p>
            <h2 id="pricing-title" className="text-2xl font-semibold md:text-3xl">
              Monthly retainers, one-off projects or ad management.
            </h2>
            <ul className="mt-5 flex flex-col gap-2 text-mute md:flex-row md:flex-wrap md:gap-x-6">
              {engagementModels.map((m) => (
                <li key={m.label}>
                  <span className="font-semibold text-white">{m.label}</span>
                  {canShow(m.price) && <> <Ph>{m.price}</Ph></>}
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href={AUDIT_HREF} className="shrink-0">Get a custom quote</ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 13. Who we're for / not for                                         */
/* ------------------------------------------------------------------ */
export function WhoFor() {
  return (
    <Section labelledBy="fit-title">
      <SectionHeader id="fit-title" eyebrow="Is this a fit?" title="We're not for everyone. That's the point." />
      <div className="grid gap-5 md:grid-cols-2">
        <div className="card p-7 md:p-8">
          <h3 className="text-lg font-semibold">We&apos;re a great fit for</h3>
          <ul className="mt-5 space-y-4">
            {whoFor.for.map((t) => (
              <li key={t} className="flex gap-3 text-mute">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-sky" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-7 md:p-8">
          <h3 className="text-lg font-semibold">We&apos;re probably not right for</h3>
          <ul className="mt-5 space-y-4">
            {whoFor.notFor.map((t) => (
              <li key={t} className="flex gap-3 text-mute">
                <Cross className="mt-0.5 h-5 w-5 shrink-0 text-mute-2" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 14. FAQ (+ FAQPage schema)                                          */
/* ------------------------------------------------------------------ */
export function FaqList({
  faqs,
  title = "Questions, answered.",
  id = "faq-title",
  className = "",
}: {
  faqs: Faq[];
  title?: string;
  id?: string;
  className?: string;
}) {
  const items = visible(faqs);
  if (!items.length) return null;
  return (
    <Section labelledBy={id} className={className}>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-4">FAQ</p>
          <h2 id={id} className="text-3xl font-semibold md:text-[2.5rem] md:leading-[1.1]">{title}</h2>
          <p className="mt-4 text-mute">
            Something else on your mind?{" "}
            <Link href="/contact" className="font-semibold text-sky underline-offset-4 hover:underline">Ask us directly</Link>.
          </p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 text-lg font-medium [&::-webkit-details-marker]:hidden">
                <span><Ph>{f.q}</Ph></span>
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong text-sky transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-6 pr-12 leading-relaxed text-mute">
                <Ph>{f.a}</Ph>
              </p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqSchema(items)} />
    </Section>
  );
}
