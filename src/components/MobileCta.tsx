"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsApp, Phone } from "./Icons";
import { site, whatsappHref, telHref } from "@/data/site";
import { track } from "@/lib/track";

/**
 * Mobile only: sticky bottom CTA bar (Free Audit + Call) and a floating WhatsApp button.
 * Visibility flags are resolved on the server and passed in, so they respect placeholder mode.
 */
export function MobileCta({ showWhatsApp, showCall }: { showWhatsApp: boolean; showCall: boolean }) {
  const pathname = usePathname();
  if (pathname === "/thank-you") return null;

  return (
    <>
      {showWhatsApp && (
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with AcrossMedia on WhatsApp"
          onClick={() => track("whatsapp_click", { location: "floating_button" })}
          className="fixed bottom-[5.5rem] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-[0_10px_30px_-6px_rgb(37_211_102/0.6)] lg:hidden"
        >
          <WhatsApp className="h-7 w-7" />
        </a>
      )}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        <div className="flex gap-2">
          <Link
            href="/contact#audit"
            className="flex min-h-12 flex-1 items-center justify-center rounded-full bg-royal text-[0.95rem] font-semibold text-white"
          >
            Get a Free Audit
          </Link>
          {showCall && (
            <a
              href={telHref()}
              onClick={() => track("call_click", { location: "mobile_bar" })}
              aria-label={`Call AcrossMedia on ${site.phone.display}`}
              className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-5 text-[0.95rem] font-semibold"
            >
              <Phone className="h-4 w-4" />
              Call
            </a>
          )}
        </div>
      </div>
    </>
  );
}
