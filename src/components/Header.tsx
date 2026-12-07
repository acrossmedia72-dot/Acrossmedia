"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Logo, ChevronDown, Menu, Cross, ArrowRight, serviceIcon } from "./Icons";
import { services } from "@/data/services";
import { SHOW_INSIGHTS } from "@/data/proof";
import { SHOW_PLACEHOLDERS } from "@/lib/placeholder";

const AUDIT_HREF = "/contact#audit";

const links = [
  { href: "/how-we-work", label: "How We Work" },
  { href: "/about", label: "About" },
  ...(SHOW_INSIGHTS ? [{ href: "/insights", label: "Insights" }] : []),
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuId = useId();
  const dropRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 ${SHOW_PLACEHOLDERS ? "top-7" : "top-0"} z-50 transition-colors duration-300 ${
        scrolled || mobileOpen ? "border-b border-line bg-ink/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-royal focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label="AcrossMedia — home" className="rounded-full">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          <li
            ref={dropRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls={`${menuId}-services`}
              onClick={() => setServicesOpen((o) => !o)}
              className={`inline-flex h-10 items-center gap-1 rounded-full px-4 text-[0.92rem] font-medium transition-colors hover:text-white ${
                isActive("/services") ? "text-white" : "text-mute"
              }`}
            >
              Services
              <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              id={`${menuId}-services`}
              hidden={!servicesOpen}
              className="absolute left-1/2 top-full w-[26rem] -translate-x-1/2 pt-3"
            >
              <ul className="card bg-ink-2/95 p-2 shadow-2xl backdrop-blur-xl">
                {services.map((s) => {
                  const Icon = serviceIcon[s.icon];
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="flex gap-3 rounded-xl p-3 transition-colors hover:bg-white/5"
                      >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-royal/20 text-sky">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-white">{s.name}</span>
                          <span className="block text-[0.8rem] leading-snug text-mute">{s.outcome}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
                <li className="mt-1 border-t border-line pt-1">
                  <Link
                    href="/services"
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-sky hover:bg-white/5"
                  >
                    All services & packages <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              </ul>
            </div>
          </li>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`inline-flex h-10 items-center rounded-full px-4 text-[0.92rem] font-medium transition-colors hover:text-white ${
                  isActive(l.href) ? "text-white" : "text-mute"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={AUDIT_HREF}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-royal px-5 text-sm font-semibold text-white transition-colors hover:bg-royal-hover sm:inline-flex"
          >
            Get a Free Audit
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-line-strong lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={`${menuId}-mobile`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <Cross className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id={`${menuId}-mobile`}
        hidden={!mobileOpen}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-ink lg:hidden"
      >
        <div className="container-x py-6">
          <p className="eyebrow mb-3">Services</p>
          <ul className="mb-6 space-y-1">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="block rounded-lg py-2.5 text-lg text-white">
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="block py-2.5 text-sm font-medium text-sky">
                All services & packages →
              </Link>
            </li>
          </ul>
          <ul className="space-y-1 border-t border-line pt-6">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className="block py-2.5 text-2xl font-semibold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={AUDIT_HREF}
            className="mt-8 flex min-h-12 items-center justify-center rounded-full bg-royal font-semibold"
          >
            Get a Free Audit
          </Link>
        </div>
      </div>
    </header>
  );
}
