# Devine Digital Academy Landing Page

Sales page for the Devine Digital Academy ₹999 digital marketing course taught by Mr. Vivek Maurya.
Flow: landing page → enroll dialog (name, WhatsApp, email) → lead logged to Google Sheets → Razorpay payment page (pre-filled) → `/success`.

## Tech stack
- **Next.js 16** (App Router), React 19, TypeScript
- **Tailwind CSS v4** with design tokens in `app/globals.css` (light + dark, follows the OS setting)
- **next/font**: Bricolage Grotesque (headings) + Geist (body), self-hosted
- **lucide-react** icons

## Structure
```
lib/content.ts            All page copy and data (curriculum, reviews, FAQs, videos, links)
app/page.tsx              Composes the sections (server component)
app/jsonld.ts             Structured data; FAQ is generated from lib/content.ts
app/api/leads/route.ts    Validates leads and forwards them to GOOGLE_SHEETS_WEBHOOK_URL
components/enroll.tsx     Enroll context, dialog (native <dialog>) and the single CTA button
components/sections/*     One file per page section
components/campaign-builder.tsx  Hero: pick a goal, see its modules and day-30 milestone
components/sections/ad-challenge.tsx  "Spot the winning ad" game with a WhatsApp challenge link
components/sections/trust-strip.tsx  ISO / MSME / location / Google reviews row under the hero
components/sections/certificate.tsx  Certificate image with what it proves
components/sections/how-it-works.tsx  Four steps from payment to certificate
components/smooth-details.tsx  <details> with animated open and close (used by the FAQ)
components/swipe-row.tsx  Phone swipe row with "1 / 3" counter and prev/next buttons
components/mobile-dock.tsx  Phone bottom dock (section links + enroll)
components/video-facade.tsx  Click-to-load YouTube player (section unmounted until videos work)
```

Design direction is "Live Ad Studio": the page borrows the look of an ad dashboard (navy panels,
monospace numbers, status pills). The page is about **9.7 screens at 390x844** after the content round
(trust strip, toolkit, certificate, steps, contact footer); measure before adding more. Challenge numbers are an illustrative example and must stay labelled as such.

To change copy, edit `lib/content.ts`. Google review text is quoted verbatim; do not copy-edit it.

## Environment
| Variable | Purpose |
| --- | --- |
| `GOOGLE_SHEETS_WEBHOOK_URL` | Apps Script web app URL that records leads |

## Development
```bash
npm install
npm run dev
```

## Tests
```bash
npm test
```
Checks content integrity (payment link, modules, reviews, FAQs), copy rules (no em dashes), privacy (no lead
storage in the browser or logs), structured data, then runs ESLint and a production build.

## Open questions
- **YouTube videos are unavailable.** `2wx8YFyenbc`, `YqWambOuoC0` and `eQh4P4bl5TA` return 404 from YouTube (deleted or private). New IDs go in `VIDEOS` in `lib/content.ts`.
- **Real logo file needed.** `public/devine_mark.png` and the favicons in `app/` were cut from the certificate image, so they are low resolution. Replace them with the client's vector logo when available. `public/devine_logo.png` is a photo of Vivek, not the logo, and is no longer used for icons.
- **Institute details to confirm.** Phone `99158 16782`, the Derabassi, Mohali address, ISO 9001:2015 and MSME registration are taken from the printed certificate (`INSTITUTE` in `lib/content.ts`). The certificate's verification URL is `devinedigitalacademy.com`, while the site is `.co.in`.
- **Purchase pixel.** `/success` fires a Meta `Purchase` event on every visit, not only after a confirmed payment.
- **Isha Kaushik's review link** previously pointed to another reviewer's review; it now links to the full Google reviews list.

## License
Proprietary. See [LICENSE](LICENSE).
