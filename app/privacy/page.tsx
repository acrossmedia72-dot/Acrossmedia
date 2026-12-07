import type { Metadata } from "next";
import { LegalPage } from "@/components/Legal";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { canShow, Ph } from "@/lib/placeholder";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How AcrossMedia collects, uses and protects your personal data, and your rights under India's DPDP Act, 2023.",
  path: "/privacy",
});

/** Grievance Officer details — required under the DPDP Act. Fill these in before launch. */
const grievance = { name: "[Grievance Officer name]", email: site.email };

export default function PrivacyPage() {
  const a = site.address;
  const address = `${a.street}, ${a.locality}, ${a.region} ${a.postalCode}, India`;
  return (
    <LegalPage title="Privacy Policy" updated="[DD Month YYYY]">
      <p>
        This policy explains how {site.name} (&quot;we&quot;, &quot;us&quot;) collects and uses your personal data when you
        visit this website or contact us, in line with India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act).
      </p>

      <section>
        <h2>1. What we collect</h2>
        <ul>
          <li>
            <strong className="text-white">Details you give us</strong> through our forms, email, phone or WhatsApp: your
            name, email, WhatsApp number, brand name, website or social handle, budget, timeline and project details.
          </li>
          <li>
            <strong className="text-white">Usage data</strong> collected through cookies and similar tools: pages visited,
            device, browser and approximate location.
          </li>
        </ul>
      </section>

      <section>
        <h2>2. Why we use it</h2>
        <ul>
          <li>To reply to your enquiry, prepare your free audit or proposal and deliver our services.</li>
          <li>To measure how our website and ads perform, using Google Analytics 4 and the Meta Pixel / Conversions API.</li>
          <li>To meet legal, tax and accounting obligations.</li>
        </ul>
        <p className="mt-3">
          We process your data on the basis of your consent (given when you tick the box on our forms) or where needed to
          provide services you ask for. We do not sell your personal data.
        </p>
      </section>

      <section>
        <h2>3. Who we share it with</h2>
        <p>
          Only with service providers that help us run our business — for example our email, CRM, scheduling (Cal.com),
          hosting (Vercel) and analytics/advertising providers (Google, Meta). Contact details sent to Meta for ad
          measurement are hashed (encrypted one-way) before they leave our servers. Some providers may store data outside
          India, with appropriate safeguards.
        </p>
      </section>

      <section>
        <h2>4. Cookies</h2>
        <p>
          We use essential cookies to make the site work, and analytics and advertising cookies to measure performance. You
          can block or delete cookies in your browser settings; the site will still work.
        </p>
      </section>

      <section>
        <h2>5. How long we keep it</h2>
        <p>
          We keep enquiry data only as long as needed for the purpose it was collected, or as required by law, and then
          delete or anonymise it.
        </p>
      </section>

      <section>
        <h2>6. Your rights</h2>
        <p>Under the DPDP Act you can:</p>
        <ul>
          <li>Ask what personal data we hold about you and how it is used</li>
          <li>Ask us to correct, complete, update or erase your data</li>
          <li>Withdraw your consent at any time (this does not affect processing already done)</li>
          <li>Nominate another person to exercise your rights</li>
          <li>Raise a grievance with us, and then with the Data Protection Board of India</li>
        </ul>
        <p className="mt-3">
          Email <a href={`mailto:${site.email}`}>{site.email}</a> to use any of these rights. We&apos;ll respond within a reasonable time.
        </p>
      </section>

      <section>
        <h2>7. Grievance Officer &amp; contact</h2>
        <p>
          {canShow(grievance.name) && (
            <>
              Grievance Officer: <Ph>{grievance.name}</Ph>
              <br />
            </>
          )}
          Email: <a href={`mailto:${grievance.email}`}>{grievance.email}</a>
          {canShow(address) && (
            <>
              <br />
              Address: <Ph>{address}</Ph>
            </>
          )}
        </p>
      </section>
    </LegalPage>
  );
}
