# L&T Electricals

Marketing site for Liam Crooks and L&T Electricals, built with Next.js, Tailwind CSS, and `shadcn/ui`.

## Run locally

```bash
npm install
npm run dev
```

## Contact form setup

The enquiry form uses the existing Resend integration. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (an address on a verified sending domain) and `CONTACT_TO_EMAIL` (Liam's destination inbox). Keep these values server-side; do not use a `NEXT_PUBLIC_` prefix.

The contact form supports up to five image or video attachments totalling 4MB and sends them through the server-side route at `src/app/api/contact/route.ts`. Both the browser and server enforce the limit, leaving room for multipart form data below Vercel's 4.5MB request limit.

The public contact details are defined in `src/lib/business.ts`. The visible service list and the structured service catalogue share `src/lib/services.ts`, keeping the website and its SEO information consistent.

The Google rating is a dated, manually checked snapshot in `src/lib/business.ts` (5.0 from 69 reviews on 3 October 2026, displayed as “over 60”). Update the rating and check date after reviewing the live listing. Read/write buttons open Google's own review interfaces for this business; no widget, API, tracking embed or subscription is used. Do not add self-serving Google star-rating markup to the site.

## Verification

Run `npm run lint`, `npm run build`, and `node scripts/verify-site.mjs`. The verification script checks metadata, service coverage, contact links and the email handler using a mocked email provider; it never sends an email.

## Legal information

The privacy, cookie and service terms pages reflect the current application. Review `docs/legal-review.md` with Liam before publishing: business identity/address, existing commercial commitments, inbox retention and provider arrangements need to match actual operations. Website copy does not implement mailbox deletion or replace the cancellation information required when agreeing individual consumer contracts.
