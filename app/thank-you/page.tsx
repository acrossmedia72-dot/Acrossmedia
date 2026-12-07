import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppButton } from "@/components/ui";
import { ConversionFire } from "@/components/ConversionFire";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Thank you — we've got your details",
  description: "Thanks for getting in touch with AcrossMedia. Here's what happens next.",
  path: "/thank-you",
  noindex: true,
});

const steps = [
  { title: "We review your brand", desc: "We look at your profiles, ads and website before we reply — so our first message is useful." },
  { title: "We reply within 1 working day", desc: "Usually under an hour on WhatsApp during business hours (Mon–Sat, 10:00–19:00 IST)." },
  { title: "You get a plan, not a pitch", desc: "Your audit or proposal with clear next steps. No pressure, no obligation." },
];

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const isAudit = type === "audit";
  return (
    <section className="relative overflow-hidden pb-24 pt-32 md:pt-44">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(60%_60%_at_50%_0%,rgb(30_79_216/0.35),transparent_70%)]" />
      <div className="container-x relative max-w-3xl text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-royal/25 text-3xl text-sky" aria-hidden="true">✓</span>
        <h1 className="mt-8 text-4xl font-semibold md:text-5xl">
          {isAudit ? "Your free audit is on its way." : "Thanks — we've got your enquiry."}
        </h1>
        <p className="mt-5 text-lg text-mute">
          {isAudit
            ? "Expect your 10-point growth plan within 48 hours."
            : "We'll be in touch within 1 working day."}{" "}
          Want to speed things up? Say hi on WhatsApp.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton location="thank_you" label="Message us on WhatsApp" message="Hi AcrossMedia! I just submitted the form on your website." />
          <Link href="/how-we-work" className="inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold text-sky hover:underline">
            See how we work while you wait →
          </Link>
        </div>

        <ol className="mt-16 grid gap-4 text-left md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="card p-6">
              <span className="text-sm font-semibold text-sky">Step {i + 1}</span>
              <h2 className="mt-2 text-lg font-semibold">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-mute">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
      <ConversionFire />
    </section>
  );
}
