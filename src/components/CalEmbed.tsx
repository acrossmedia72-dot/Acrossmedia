"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

type CalFn = ((...args: unknown[]) => void) & { q?: unknown[]; ns?: Record<string, unknown>; loaded?: boolean };
declare global {
  interface Window {
    Cal?: CalFn;
  }
}

/** Inline Cal.com booking widget. Loads the embed script only when scrolled near. Fires a "booking" conversion. */
export function CalEmbed({ calLink }: { calLink: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        setLoad(true);
        io.disconnect();
      }
    }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!load || !ref.current) return;
    // Official Cal.com embed bootstrap (queues calls until embed.js loads)
    (function (C: Window & typeof globalThis, A: string, L: string) {
      const p = (a: CalFn, ar: unknown) => {
        a.q!.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        (function (...args: unknown[]) {
          const cal = C.Cal!;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            const s = d.createElement("script");
            s.src = A;
            s.async = true;
            d.head.appendChild(s);
            cal.loaded = true;
          }
          if (args[0] === L) {
            const api = function (...a: unknown[]) {
              p(api as CalFn, a);
            } as CalFn;
            const namespace = args[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns![namespace] = cal.ns![namespace] || api;
              p(cal.ns![namespace] as CalFn, args);
              p(cal, ["initNamespace", namespace]);
            } else p(cal, args);
            return;
          }
          p(cal, args);
        } as CalFn);
    })(window, "https://app.cal.com/embed/embed.js", "init");

    const Cal = window.Cal!;
    Cal("init", { origin: "https://cal.com" });
    Cal("inline", { elementOrSelector: ref.current, calLink, layout: "month_view", config: { theme: "dark" } });
    Cal("ui", { theme: "dark", cssVarsPerTheme: { dark: { "cal-brand": "#1E4FD8" } }, hideEventTypeDetails: false });
    Cal("on", {
      action: "bookingSuccessful",
      callback: () => track("booking", { location: "contact_cal_embed" }),
    });
  }, [load, calLink]);

  return (
    <div ref={ref} className="min-h-[34rem] w-full overflow-hidden rounded-2xl" aria-label="Book a 20-minute strategy call">
      {!load && <p className="p-6 text-sm text-mute">Loading calendar…</p>}
    </div>
  );
}
