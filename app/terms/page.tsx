import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/Legal";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description: "The terms that apply when you use the AcrossMedia website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="[DD Month YYYY]">
      <p>By using this website you agree to these terms. If you don&apos;t agree, please don&apos;t use the site.</p>
      <section>
        <h2>1. About this website</h2>
        <p>
          This website is run by {site.name}. It describes our services and lets you contact us. Information here is general
          and may change without notice.
        </p>
      </section>
      <section>
        <h2>2. Our work and content</h2>
        <p>
          Text, design, logos and creative shown on this site belong to {site.name} or to our clients, who have allowed us to
          feature it. Please don&apos;t copy or reuse it without written permission.
        </p>
      </section>
      <section>
        <h2>3. Results</h2>
        <p>
          Case studies and figures describe results for specific clients over specific periods. They are not a promise of
          the same results for your brand — every market, budget and product is different.
        </p>
      </section>
      <section>
        <h2>4. Client engagements</h2>
        <p>
          Any work we do for you is governed by a separate proposal or agreement, which takes priority over these terms.
        </p>
      </section>
      <section>
        <h2>5. Links to other sites</h2>
        <p>We link to third-party sites such as Instagram, WhatsApp and Cal.com. We aren&apos;t responsible for their content or policies.</p>
      </section>
      <section>
        <h2>6. Liability</h2>
        <p>
          We work to keep this site accurate and available, but provide it &quot;as is&quot;. To the extent the law allows, we
          aren&apos;t liable for losses arising from your use of the site.
        </p>
      </section>
      <section>
        <h2>7. Privacy</h2>
        <p>
          How we handle personal data is explained in our <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>
      <section>
        <h2>8. Governing law</h2>
        <p>These terms are governed by the laws of India. Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </LegalPage>
  );
}
