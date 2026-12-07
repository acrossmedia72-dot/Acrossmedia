# AcrossMedia website (v2)

Next.js 15 (App Router) + Tailwind CSS 4. Dark theme (`#0A0A0F`), Poppins, conversion-focused structure.

```bash
npm install
npm run dev        # http://localhost:3000 — placeholders visible
npm run build      # production build — placeholders hidden
```

## How placeholders work

Anything you still need to supply is written as `[BRACKETED]` text in `src/data/*`.

| Where | Placeholders are… |
| --- | --- |
| `npm run dev` and Vercel **preview** deploys | **shown**, highlighted in amber, with a banner on top (and `noindex`) |
| Vercel **production** | **hidden** — any item or section containing a `[bracket]` is not rendered |

So the site never shows fake proof: fill in real data and it appears automatically.
Override with `NEXT_PUBLIC_SHOW_PLACEHOLDERS=true|false`.

## Where to put your real data

| File | What's in it |
| --- | --- |
| `src/data/site.ts` | City, phone, WhatsApp, address, Google Maps links, Cal.com link, founder, Google rating, showreel, AcrossAds URL, partner badges, open roles |
| `src/data/stats.ts` | **The only place numbers live** — brands, reach, ROAS, retention + the "Across X active accounts, period" footnote |
| `src/data/proof.ts` | Client logos, case studies, creative gallery, testimonials, video testimonial, team, studio photos, milestones, insights |
| `src/data/services.ts` | Service pages, per-month deliverable counts, packages & prices, engagement-model prices |
| `src/data/content.ts` | Homepage FAQs (2 need a value), process, differentiators, who-we're-for |
| `src/data/industries.ts` | The 5 industry pages |

Images go in `public/` (e.g. `public/work/…`, `public/clients/…`, `public/team/…`) as WebP/AVIF;
reference them as `/work/case-1-cover.webp`. Logos: SVG or transparent PNG/WebP.

## Environment variables

See `.env.example`. On Vercel: Project → Settings → Environment Variables.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain (default `https://acrossmedia.in`) |
| `NEXT_PUBLIC_GA4_ID` | GA4 measurement ID (`G-…`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID |
| `META_CAPI_ACCESS_TOKEN` | Meta Conversions API token (server-side, secret) |
| `LEAD_WEBHOOK_URL` | Where form leads go (Zapier / Make / n8n / CRM / Google Apps Script) |
| `RESEND_API_KEY`, `LEAD_EMAIL_TO`, `LEAD_EMAIL_FROM` | Optional email notification per lead |

**At least one lead destination must be set in production**, otherwise the forms show an error
instead of silently losing leads.

## Conversion tracking

| Event | GA4 | Meta (Pixel + CAPI, de-duplicated by `event_id`) |
| --- | --- | --- |
| Form submit (audit / enquiry) | `generate_lead` (on `/thank-you`) | `Lead` — server event sent from `/api/lead` with hashed email/phone |
| WhatsApp click | `whatsapp_click` | `Contact` |
| Call click | `call_click` | `Contact` |
| Cal.com booking | `book_appointment` | `Schedule` |

Mark `generate_lead` and `book_appointment` as key events in GA4.

## Launch checklist

- [ ] Fill `src/data/site.ts` (phone, WhatsApp, address, maps, Cal.com, founder, city)
- [ ] Fill `src/data/stats.ts` with real numbers + footnote
- [ ] Add 8–12 real client logos, 3 case studies, up to 6 creatives, 3 testimonials
- [ ] Set prices in `src/data/services.ts` (or leave bracketed to hide them)
- [ ] Set env vars: lead webhook/email, GA4, Meta Pixel, CAPI token
- [ ] Point `acrossmedia.in` at the Vercel project (Settings → Domains)
- [ ] Have the Privacy Policy reviewed (DPDP Act) and add the Grievance Officer name + "last updated" dates
- [ ] Insights + newsletter: add 3+ articles to `insights` in `src/data/proof.ts`, then build the `/insights` pages
- [ ] Check social profile URLs and the `hello@acrossmedia.in` inbox are real

## Redirects

`/brands` → `/work?view=clients` (301) · `/insights` → `/` (temporary, until articles exist) · old placeholder case-study URLs → `/work` (301).
