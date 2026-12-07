import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/data/site";
import { team, culturePhotos, milestones } from "@/data/proof";
import { PageHero, Section, SectionHeader, CtaPair } from "@/components/ui";
import { Media } from "@/components/Media";
import { ArrowUpRight } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { canShow, isFilled, Ph, visible } from "@/lib/placeholder";

export const metadata: Metadata = pageMeta({
  title: "About AcrossMedia — The In-House Team Behind the Work",
  description:
    "Meet AcrossMedia: strategists, creators, editors, developers and performance marketers under one roof — and the story of why we started.",
  path: "/about",
  ogTitle: "The in-house team behind the work.",
  eyebrow: "About us",
});

export default function AboutPage() {
  const teamItems = visible(team);
  const photos = visible(culturePhotos);
  const timeline = visible(milestones);
  const hiring = site.careers.roles.length > 0;

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="The team behind the scroll-stop."
        sub="Strategists, creators, editors, developers and performance marketers — under one roof, focused on one thing: growing your brand."
      />

      {/* Story + Mission/Vision (merged) */}
      <Section labelledBy="story-title" className="!pt-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow mb-4">Our story</p>
            <h2 id="story-title" className="text-2xl font-semibold leading-snug md:text-[1.75rem]">
              Great brands deserve to be seen wherever their customers scroll.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-mute">
              <p>
                AcrossMedia{canShow(site.foundedYear) && <> started in <Ph>{site.foundedYear}</Ph> and</>} began with a simple
                belief: great brands deserve to be seen everywhere their customers scroll.
              </p>
              <p>
                So we built an in-house team of strategists, creators and performance marketers who plan, make and run
                everything together — and report on what actually matters: enquiries, sales and growth.
              </p>
            </div>
          </div>
          <div className="card self-start p-8 md:p-10">
            <p className="eyebrow mb-4">Mission &amp; vision</p>
            <p className="text-lg leading-relaxed">
              To help ambitious brands reach the right people, resonate through honest creative and keep growth going with
              data — so the best product wins, not the biggest budget.
            </p>
            <p className="mt-6 text-mute">
              We work in a creative, curious and accountable way: clear targets, honest reports, no hiding behind vanity
              metrics.
            </p>
          </div>
        </div>
      </Section>

      {teamItems.length > 0 && (
        <Section labelledBy="team-title" className="bg-ink-2">
          <SectionHeader
            id="team-title"
            eyebrow="The team"
            title="Small team. Big range."
            intro="100% in-house. The people you meet are the people who do the work."
          />
          <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {teamItems.map((m, i) => (
              <li key={i}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-3">
                  <Media src={m.photo} alt={`${m.name}, ${m.role}`} label="Team photo" sizes="(min-width:768px) 25vw, 50vw" />
                </div>
                <p className="mt-3 font-semibold"><Ph>{m.name}</Ph></p>
                <p className="text-sm text-mute"><Ph>{m.role}</Ph></p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {photos.length > 0 && (
        <Section labelledBy="culture-title">
          <SectionHeader
            id="culture-title"
            eyebrow="Inside the studio"
            title="Where the work gets made."
            action={
              hiring ? (
                <Link href="/careers" className="inline-flex items-center gap-2 font-semibold text-sky hover:underline">
                  We&apos;re hiring <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : undefined
            }
          />
          <ul className="grid gap-4 md:grid-cols-3">
            {photos.map((p, i) => (
              <li key={i} className={`relative overflow-hidden rounded-2xl bg-ink-3 ${i === 0 ? "aspect-[4/5] md:row-span-2 md:aspect-auto" : "aspect-[4/3]"}`}>
                <Media src={p.src} alt={p.alt} label={p.src} sizes="(min-width:768px) 33vw, 100vw" />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {timeline.length > 0 && (
        <Section labelledBy="milestones-title" className="bg-ink-2">
          <SectionHeader id="milestones-title" eyebrow="Milestones" title="How far we've travelled." />
          <ol className="relative space-y-10 border-l border-line-strong pl-8 md:ml-4">
            {timeline.map((m, i) => (
              <li key={i} className="relative">
                <span aria-hidden="true" className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full bg-sky ring-4 ring-ink-2" />
                <p className="text-sm font-semibold text-sky"><Ph>{m.year}</Ph></p>
                <h3 className="mt-1 text-xl font-semibold"><Ph>{m.title}</Ph></h3>
                <p className="mt-1 text-mute"><Ph>{m.desc}</Ph></p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* AcrossAds — mentioned only here */}
      <Section labelledBy="acrossads-title">
        <div className="card flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Sister company</p>
            <h2 id="acrossads-title" className="text-2xl font-semibold md:text-3xl">{site.acrossAds.name}</h2>
            <p className="mt-3 text-mute">{site.acrossAds.blurb}</p>
          </div>
          {canShow(site.acrossAds.url) && (
            <a
              href={isFilled(site.acrossAds.url) ? site.acrossAds.url : undefined}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-line-strong px-6 font-semibold hover:border-white/40"
            >
              Visit <Ph>{site.acrossAds.url}</Ph> <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="card bg-[radial-gradient(70%_90%_at_100%_0%,rgb(30_79_216/0.3),transparent_60%)] p-8 md:p-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Let&apos;s grow your brand together.</h2>
          <CtaPair location="about_footer" className="mt-8" />
        </div>
      </Section>
    </>
  );
}
