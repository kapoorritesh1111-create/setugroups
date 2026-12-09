# SETU Groups corporate site

Next.js App Router website for SETU Groups LLC. Production is served by the existing Vercel project at www.setugroups.com. Set Node.js 24, use the committed npm lockfile, and run:

```sh
npm ci
npm run lint
npm test
npm run build
npm start
```

The site supports English and Hindi. Corporate imagery and font licenses are under `public/story` and `public/fonts`; keep the official SETU symbol unchanged. Product screenshots under `public/ecosystem` are the SETU Flow Academy demo, SETU Track's actual UI with a synthetic local workspace, and the current offline Finaveli Partner edition with a fictional invoice. Never copy customer records, private offline HTML, credentials, or an internal workspace capture into this repository.

The launch uses direct email to hello@setugroups.com. The contact form is not rendered and the old API route returns HTTP 410 unless explicitly enabled. The optional future contact route requires `CONTACT_FORM_ENABLED=true` and uses Resend's `RESEND_API_KEY`, `FROM_EMAIL` and `TO_EMAIL` (see `.env.example`). An unconfigured or rejected provider response returns failure, rather than implying a message was sent. The endpoint throttles per service instance; it is not a global abuse quota. There is no CRM write integration.

Old `/products/setu-crm` URLs permanently redirect to the localized SETU Flow product page. Keep older case-study URLs when editing the route inventory.

### Language routing
Unlocalized URLs choose the visitor’s saved language first, then Georgian for
Georgia (GE) or Russian for Russia (RU) from Vercel’s public-IP country header.
Elsewhere, the visitor’s browser language selects a supported language, with
English as the fallback. Explicit /en, /hi, /ka and /ru URLs always work
regardless of location. The header menu remembers a manual choice in a
first-party language cookie; it takes precedence on later visits. The dynamic
redirect is not shared-cacheable, and no IP is written to a cookie or log.
