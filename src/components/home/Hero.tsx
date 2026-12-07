import Link from "next/link";
import { site } from "@/data/site";
import { getStat } from "@/data/stats";
import { auditPoints } from "@/data/content";
import { ButtonLink, AUDIT_HREF } from "@/components/ui";
import { LazyVideo } from "@/components/LazyVideo";
import { ArrowRight, Star } from "@/components/Icons";
import { canShow, isFilled, Ph } from "@/lib/placeholder";

/** Right-hand hero visual: the real showreel once it exists, otherwise a clean preview of the free audit. */
function HeroVisual() {
  const reel = site.showreel;
  if (isFilled(reel)) {
    return (
      <LazyVideo
        src={reel.src}
        poster={reel.poster}
        label="AcrossMedia showreel — a montage of recent client work"
        className="aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-line"
      />
    );
  }

  const preview = auditPoints.slice(0, 5);
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgb(30_79_216/0.35),transparent_65%)] blur-2xl" />
      <div className="card relative bg-ink-2/90 p-6 shadow-2xl backdrop-blur md:p-7">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky">Free growth audit</p>
            <p className="mt-1 text-lg font-semibold">What we check for you</p>
          </div>
          <span className="rounded-full border border-sky/40 bg-royal/15 px-3 py-1 text-xs font-semibold text-sky">48 hrs</span>
        </div>
        <ol className="mt-6 space-y-3">
          {preview.map((p, i) => (
            <li key={p.title} className="flex items-start gap-3 rounded-xl border border-line bg-white/[0.02] p-3.5">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-royal/25 text-xs font-semibold text-sky">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-sm font-semibold">{p.title}</span>
                <span className="block text-xs leading-relaxed text-mute">{p.desc}</span>
              </span>
            </li>
          ))}
        </ol>
        <Link href={AUDIT_HREF} className="mt-5 flex items-center justify-between rounded-xl bg-royal px-4 py-3 text-sm font-semibold transition-colors hover:bg-royal-hover">
          + {auditPoints.length - preview.length} more checks · Get yours free
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export function Hero() {
  const leads = getStat("leads");
  const brands = getStat("brands");
  const showLeads = canShow(leads.value);
  const showBrands = canShow(brands.value);
  const showRating = canShow(site.google.rating) && canShow(site.google.reviewCount);
  const proof = [showLeads, showBrands, showRating].filter(Boolean).length;

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_55%_at_80%_10%,rgb(30_79_216/0.32),transparent_70%),radial-gradient(40%_40%_at_0%_100%,rgb(17_22_52/0.9),transparent_70%)]"
      />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <h1 id="hero-title" className="text-[2.6rem] font-semibold leading-[1.04] sm:text-6xl lg:text-[4.4rem]">
            Social, content &amp; ads that turn <span className="text-gradient">scrolls into sales.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mute md:text-xl">
            AcrossMedia is a {canShow(site.city) && (<><Ph>{site.city}</Ph>-based, </>)}100% in-house team running social
            media, content, performance marketing and websites for D2C, real estate, food &amp; B2B brands.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={AUDIT_HREF}>Get a Free Audit</ButtonLink>
            <ButtonLink href="/how-we-work" variant="secondary" arrow={false}>
              See How We Work
            </ButtonLink>
          </div>
          {proof > 0 && (
            <ul className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-mute">
              {showLeads && (
                <li>
                  <strong className="font-semibold text-white"><Ph>{leads.value}</Ph></strong> qualified leads generated
                </li>
              )}
              {showBrands && (
                <li className="before:mr-3 before:content-['·'] first:before:hidden">
                  Trusted by <strong className="font-semibold text-white"><Ph>{brands.value}</Ph></strong> brands
                </li>
              )}
              {showRating && (
                <li className="before:mr-3 before:content-['·'] first:before:hidden">
                  <a
                    href={isFilled(site.google.reviewsUrl) ? site.google.reviewsUrl : undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white"
                  >
                    <Star className="h-4 w-4 text-amber-400" />
                    <strong className="font-semibold text-white"><Ph>{site.google.rating}</Ph></strong> on Google (
                    <Ph>{site.google.reviewCount}</Ph> reviews)
                  </a>
                </li>
              )}
            </ul>
          )}
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
