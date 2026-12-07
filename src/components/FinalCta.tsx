import { AuditForm } from "./forms/AuditForm";
import { WhatsAppButton } from "./ui";

export function FinalCta({
  id = "audit",
  title = "Get your free social & ads audit.",
  location = "home_final_cta",
}: {
  id?: string;
  title?: string;
  location?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-28">
      <div className="container-x">
        <div className="card relative overflow-hidden bg-[radial-gradient(70%_90%_at_100%_0%,rgb(30_79_216/0.35),transparent_60%)] p-7 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <p className="eyebrow mb-4">Free audit</p>
              <h2 id={`${id}-title`} className="text-3xl font-semibold leading-[1.1] md:text-[2.75rem]">
                {title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mute">
                We&apos;ll review your Instagram, ad account and website and send you a 10-point growth plan within 48 hours.
                No cost, no obligation.
              </p>
              <ul className="mt-6 space-y-2 text-sm text-mute">
                <li>✓ What&apos;s holding your content back</li>
                <li>✓ Where your ad budget is leaking</li>
                <li>✓ Quick wins for your website</li>
              </ul>
              <div className="mt-8">
                <WhatsAppButton location={`${location}_whatsapp`} label="Prefer WhatsApp? Message us" />
              </div>
            </div>
            <AuditForm location={location} />
          </div>
        </div>
      </div>
    </section>
  );
}
