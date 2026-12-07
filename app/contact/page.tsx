import type { Metadata } from "next";
import { site } from "@/data/site";
import { PageHero, Section, WhatsAppButton, CallLink, phoneAvailable } from "@/components/ui";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { AuditForm } from "@/components/forms/AuditForm";
import { CalEmbed } from "@/components/CalEmbed";
import { Calendar, Clock, Mail, Pin } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { canShow, isFilled, Ph, PhBox, SHOW_PLACEHOLDERS } from "@/lib/placeholder";

export const metadata: Metadata = pageMeta({
  title: "Contact — Book a Call or Get a Free Audit",
  description:
    "Book a 20-minute strategy call, send an enquiry or get a free social & ads audit. We reply within 1 working day — usually under an hour on WhatsApp.",
  path: "/contact",
  ogTitle: "Let's grow your brand. Book a call or get a free audit.",
  eyebrow: "Contact",
});

export default function ContactPage() {

  const a = site.address;
  const fullAddress = `${a.street}, ${a.locality}, ${a.region} ${a.postalCode}`;
  const calReady = isFilled(site.calLink);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's grow your brand."
        sub="Book a call, send us the details, or start with a free audit. We reply within 1 working day — usually under an hour on WhatsApp."
      />

      {/* Lead magnet */}
      <section id="audit" aria-labelledby="audit-title" className="pb-16">
        <div className="container-x">
          <div className="card grid gap-10 bg-[radial-gradient(70%_90%_at_100%_0%,rgb(30_79_216/0.35),transparent_60%)] p-7 md:p-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <p className="eyebrow mb-4">Free audit</p>
              <h2 id="audit-title" className="text-3xl font-semibold leading-[1.1] md:text-4xl">
                Get a free 10-point growth plan.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mute">
                We&apos;ll review your Instagram, ad account and website and send a 10-point growth plan within 48 hours.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-mute">
                <li>✓ Content and profile review</li>
                <li>✓ Ad account and tracking check</li>
                <li>✓ Website speed and conversion quick wins</li>
              </ul>
            </div>
            <AuditForm location="contact_audit" />
          </div>
        </div>
      </section>

      {/* Two paths */}
      <Section id="enquiry" labelledBy="paths-title" className="bg-ink-2">
        <h2 id="paths-title" className="text-3xl font-semibold md:text-4xl">Prefer to talk it through?</h2>
        <p className="mt-3 text-lg text-mute">Pick whichever is easier for you.</p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="card p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-royal/20 text-sky"><Calendar className="h-5 w-5" /></span>
              <h3 className="text-xl font-semibold">A · Book a 20-min strategy call</h3>
            </div>
            <p className="mt-3 text-mute">Choose a time that suits you. We&apos;ll look at your brand before the call.</p>
            <div className="mt-6">
              {calReady ? (
                <CalEmbed calLink={site.calLink} />
              ) : SHOW_PLACEHOLDERS ? (
                <PhBox label={`Cal.com inline booking — set calLink ${site.calLink} in src/data/site.ts`} className="min-h-[24rem]" />
              ) : (
                <div className="rounded-2xl border border-line p-6 text-mute">
                  <p>Online booking is coming soon. Message us and we&apos;ll set up a time that works for you.</p>
                  <WhatsAppButton location="contact_booking_fallback" label="Book via WhatsApp" message="Hi AcrossMedia! I'd like to book a 20-min strategy call." className="mt-5" />
                </div>
              )}
            </div>
          </div>

          <div className="card p-6 md:p-8">
            <h3 className="text-xl font-semibold">B · Send us an enquiry</h3>
            <p className="mb-6 mt-3 text-mute">The more you tell us, the more useful our first reply will be.</p>
            <EnquiryForm />
          </div>
        </div>
      </Section>

      {/* Details + map */}
      <Section labelledBy="visit-title">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="visit-title" className="text-2xl font-semibold">Contact details</h2>
            <ul className="mt-6 space-y-5 text-mute">
              <li>
                <WhatsAppButton location="contact_details" />
              </li>
              {phoneAvailable() && (
                <li>
                  <CallLink location="contact_details" className="inline-flex items-center gap-3 hover:text-white" />
                </li>
              )}
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 hover:text-white">
                  <Mail className="h-4 w-4" /> {site.email}
                </a>
              </li>
              {canShow(fullAddress) && (
                <li className="flex gap-3">
                  <Pin className="mt-1 h-4 w-4 shrink-0" />
                  <span>
                    <Ph>{fullAddress}</Ph>
                    {canShow(site.mapsUrl) && (
                      <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-sm font-semibold text-sky hover:underline">
                        Get directions on Google Maps
                      </a>
                    )}
                  </span>
                </li>
              )}
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4" /> {site.hours.label}
              </li>
            </ul>
          </div>
          {canShow(site.mapEmbedUrl) && (
            <div className="relative min-h-80 overflow-hidden rounded-2xl border border-line bg-ink-3">
              {isFilled(site.mapEmbedUrl) ? (
                <iframe
                  src={site.mapEmbedUrl}
                  title={`Map showing the AcrossMedia studio in ${site.city}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale invert-[0.9] hue-rotate-180"
                />
              ) : (
                <PhBox label={`Google Map embed — ${site.mapEmbedUrl}`} className="absolute inset-0" />
              )}
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
