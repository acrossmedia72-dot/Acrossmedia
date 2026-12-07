import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { Analytics } from "@/components/Analytics";
import { JsonLd, phoneAvailable, whatsappAvailable } from "@/components/ui";
import { site } from "@/data/site";
import { localBusinessSchema, organizationSchema, ogImage } from "@/lib/seo";
import { SHOW_PLACEHOLDERS } from "@/lib/placeholder";

const poppins = localFont({
  src: [
    { path: "../src/fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../src/fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../src/fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "../src/fonts/poppins-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AcrossMedia — Social Media, Content & Ads Agency in India",
    template: "%s | AcrossMedia",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    url: "/",
    images: [{ url: ogImage("Social, content & ads that turn scrolls into sales."), width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  // Preview builds must never be indexed.
  robots: SHOW_PLACEHOLDERS ? { index: false, follow: false } : { index: true, follow: true },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={poppins.variable}>
      <body>
        {SHOW_PLACEHOLDERS && (
          <div className="fixed inset-x-0 top-0 z-[60] h-7 truncate bg-amber-400 px-4 py-1.5 text-center text-xs font-semibold text-ink">
            Preview build — <mark className="bg-ink/15 px-1 text-ink">[highlighted]</mark> items are placeholders and are
            hidden automatically in production.
          </div>
        )}
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileCta showWhatsApp={whatsappAvailable()} showCall={phoneAvailable()} />
        <JsonLd data={organizationSchema()} />
        <JsonLd data={localBusinessSchema()} />
        <Analytics />
      </body>
    </html>
  );
}
