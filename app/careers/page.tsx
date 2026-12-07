import type { Metadata } from "next";
import { site } from "@/data/site";
import { PageHero, Section } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Careers at AcrossMedia",
  description: "Join an in-house team of strategists, creators, editors and performance marketers. See open roles or send us your portfolio.",
  path: "/careers",
  eyebrow: "Careers",
});

export default function CareersPage() {
  const roles = site.careers.roles;
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={roles.length ? "We're hiring." : "Want to make brands travel with us?"}
        sub="We're an in-house team of strategists, creators, editors, developers and performance marketers. We care about craft, curiosity and owning our numbers."
      />
      <Section className="!pt-0">
        {roles.length ? (
          <ul className="grid gap-4">
            {roles.map((r) => (
              <li key={r.title} className="card flex flex-col gap-4 p-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{r.title}</h2>
                  <p className="mt-1 text-sm text-mute">{r.type} · {r.location}</p>
                  <p className="mt-3 max-w-2xl text-mute">{r.description}</p>
                </div>
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${r.title}`)}`}
                  className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-royal px-6 font-semibold"
                >
                  Apply
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card max-w-2xl p-8">
            <h2 className="text-2xl font-semibold">No open roles right now.</h2>
            <p className="mt-3 text-mute">
              We&apos;re always happy to meet talented people. Send your portfolio or CV to{" "}
              <a href={`mailto:${site.email}?subject=Portfolio`} className="font-semibold text-sky underline">{site.email}</a>{" "}
              and tell us what you&apos;d love to work on.
            </p>
          </div>
        )}
      </Section>
    </>
  );
}
