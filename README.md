# Dreki Solutions Site

Single-page Sites website for Dreki Solutions LLC, built with Vinext and Next.js.

## Local development

Requires Node.js `24.x`.

```bash
npm install
npm run dev
npm run lint
npm test
```

`npm run build` creates the standard `.next` output used by Vercel. The
Vinext/Sites build remains available through `npm run build:sites`.

Google Analytics (`G-9NPJ7GQ70H` and `G-B1ZZKQWN3M`) loads from the shared root layout on all pages.
Keep enhanced measurement for browser history changes enabled in the Google
Analytics web stream to track navigation between pages. Optional Cloudflare
Web Analytics uses `NEXT_PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN` when configured.

The Meta Pixel ID lives in `app/meta-pixel.ts`. It sends a `PageView` on public
pages, a `Lead` after a confirmed snapshot, audit or contact request, and a
`CompleteRegistration` after a confirmed giveaway entry. It sends no form
details, never loads on billing, checkout, admin or Asgard pages, and follows
the footer's Ad measurement settings and Global Privacy Control.

## Free digital presence audit

`/free-audit` collects owner first/last name, email, company, city, state,
required phone, optional unchecked SMS consent, and a separate required,
unchecked Terms and Privacy Policy agreement. `/api/audit-requests`
sends requests only to `brett@dreki-solutions.ai` using Resend. Configure
server-only `RESEND_API_KEY` and `AUDIT_FROM_EMAIL` (a verified Resend sender).
Success appears only after Resend accepts an email with a message ID.
This form does not enroll contacts in an SMS service or send any texts.

Emails retain the SMS consent choice and wording/version, separate policy
agreement and Terms version, public policy links, and request ID;
email receipt time records when the request arrived. Failed sends preserve
the form. Unchanged retries reuse a Resend idempotency key. Validation,
bounded request bodies, an empty honeypot, and best-effort per-instance
throttling reduce abuse; configure platform rate limits for shared enforcement
across serverless instances if traffic requires it.

## Food makers giveaway

`/food-makers-giveaway` is the New Year, New Marketing Giveaway page for
small-batch food makers. The entry form posts JSON to `/api/giveaway-entry`,
which forwards it to the server-only `GIVEAWAY_WEBHOOK_URL`. Production should
use `https://drekisolutions.app.n8n.cloud/webhook/food-makers-giveaway-entry`.
If that variable is unset, the API does not call a webhook and the page asks
the visitor to email `brett@dreki-solutions.ai`. The payload includes an empty
`company_website_confirm` field for the spam check.

## Services video

`/watch` hosts the 74 second services video that marketing emails link to. The home
page plays the same video, and the header and footer link to `/watch`. Media
lives in `public/video/`. Sent emails load `dreki-services-preview.gif` from
there, so keep that path. When the video changes, update the files, `duration`,
chapter times and transcript in `app/watch/video.ts`.

## Voice capture

Sofia files confirmed caller messages through `POST /api/voice/capture`. Delivery creates a ClickUp task and sends email with the existing Gmail credential. The checklist for `VOICE_CLICKUP_LIST_ID` and `VOICE_NOTIFY_EMAIL` is in `docs/voice-env.md`.

## Structure

- `app/` contains the server-rendered page and focused client experience.
- `public/brand/` contains approved, optimized Dreki brand assets.
- `tests/rendered-html.test.mjs` validates semantic output, links, metadata,
  schema, and prohibited public positioning.
- `.openai/hosting.json` stores Sites hosting identifiers and declares no D1 or
  R2 resources.
