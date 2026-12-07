import Link from "next/link";
import Image from "next/image";
import { Logo, Mail, Pin, Clock, socialIcon } from "./Icons";
import { CallLink, phoneAvailable } from "./ui";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { canShow, Ph, visible } from "@/lib/placeholder";

export function Footer() {
  const year = new Date().getFullYear();
  const a = site.address;
  const fullAddress = `${a.street}, ${a.locality}, ${a.region} ${a.postalCode}`;
  const company = [
    { href: "/how-we-work", label: "How We Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/careers", label: "Careers" },
  ];

  return (
    <footer className="border-t border-line bg-ink-2 pb-28 pt-16 lg:pb-12">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <Link href="/" aria-label="AcrossMedia — home" className="inline-block rounded-full">
              <Logo />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">{site.blurb}</p>
            <p className="mt-5 text-sm font-semibold tracking-wide text-sky">{site.tagline}</p>
            <ul className="mt-6 flex gap-2" aria-label="Social media">
              {visible(site.socials).map((s) => {
                const Icon = socialIcon[s.icon];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`AcrossMedia on ${s.label}`}
                      className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-mute transition-colors hover:border-sky hover:text-white"
                    >
                      <Icon className="h-[1.1rem] w-[1.1rem]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="text-sm font-semibold text-white">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-mute hover:text-white">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className="text-sm font-semibold text-white">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-mute hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-mute">
              {phoneAvailable() && (
                <li>
                  <CallLink location="footer" className="inline-flex items-center gap-2.5 hover:text-white" />
                </li>
              )}
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:text-white">
                  <Mail className="h-4 w-4" />
                  {site.email}
                </a>
              </li>
              {canShow(fullAddress) && (
                <li>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex gap-2.5 hover:text-white"
                  >
                    <Pin className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <Ph>{fullAddress}</Ph>
                      <span className="block text-xs text-sky">Open in Google Maps</span>
                    </span>
                  </a>
                </li>
              )}
              <li className="inline-flex items-center gap-2.5">
                <Clock className="h-4 w-4" />
                {site.hours.label}
              </li>
            </ul>
          </div>
        </div>

        {visible(site.partnerBadges).length > 0 && (
          <ul className="mt-12 flex flex-wrap items-center gap-6 border-t border-line pt-8" aria-label="Partner badges">
            {visible(site.partnerBadges).map((b) => (
              <li key={b.name}>
                <Image src={b.image} alt={b.name} width={140} height={48} className="h-12 w-auto" />
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-8 text-xs text-mute-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
