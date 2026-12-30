# MindReply Public Surface Reconstruction — Discovery Brief

**Date:** 2026-12-30  
**Repository:** `Mind-Reply/mindreply-app`  
**Working branch:** `feat/public-surface-reconstruction-2026-12-30`  
**Scope:** Public commercial website and visitor journey. Documentation-only first commit; no production surface changed.

## 1. Verified source baseline

- Canonical engineering repository is `Mind-Reply/mindreply-app` (public, active, default branch `main`).
- Main head inspected: `443bee340181b0a7ff820b71e26e33e79373c3c4` (2026-12-28).
- Root `app/page.tsx` renders `PublicHome` from `apps/web-replycontrol/app/components/PublicHome.tsx`.
- Root `app/layout.tsx` sets canonical metadata for `https://mind-reply.com`, multilingual alternate URLs, Open Graph/Twitter metadata, and Google Analytics tag `G-MDMV5H2SFK`.
- `PublicHome.tsx` currently positions the brand as an operating system / owner-governed operations platform and links to platform, operations, agents, evidence, services, regions, pricing, resources, wallet and assessment routes.
- `MindReplyCommercialLayer.tsx` adds a £600 one-time Website Completion Package, assessment request and invoice-first route. It explicitly says secure checkout is not exposed until configuration and webhook path are verified.
- Existing style stack is spread across `globals.css`, `mission-control.css`, `frontend-polish.css` and `flow-premium.css`. It uses dark navy/black surfaces, blue and lime accents, IBM Plex Sans/Mono, gradients, animated effects and console-like cards.

## 2. Public-surface discrepancy — confirmed

Search-indexed public pages currently describe different product stories:

- `https://mind-reply.com/`: Website Leak Audit and WebChat Operators; lead capture, visitor qualification and enquiry routing.
- `https://web.mind-reply.com/products`: MRagent free first read, £600 Website Completion Package, and recurring Growth/Pro offers.
- `https://web.mind-reply.com/pricing`: Signal/free, Completion/£600, Growth/£49 per month and Pro/£129 per month.
- `https://web.mind-reply.com/agent`: MRagent pressure, protection, tone and next-move experience.
- `https://web.mind-reply.com/contact`: package request and human handoff route.

The public homepage and product subdomain do not currently read as one consistent commercial journey. Search-indexed content is useful for discovery but is not a substitute for a fresh browser/runtime crawl of every route.

### Additional route-ownership discrepancy found in Git

- Root `package.json` runs `next dev` / `next build` from the repository root.
- Root `app/page.tsx` imports the nested `PublicHome` component from `apps/web-replycontrol`, but the root App Router does not contain matching root route files for `/pricing`, `/contact` or `/audit`.
- The nested `apps/web-replycontrol/app/pricing/page.tsx`, `contact/page.tsx`, `audit/page.tsx` and `services/page.tsx` exist, but their existence alone does not make them routes in the root Next.js app.
- Root `app/services/page.tsx` is a separate microservice/status catalogue, while nested `apps/web-replycontrol/app/services/page.tsx` is an eight-capability commercial services page. The same route path has two different implementations depending on app root.
- Root `next.config.ts` rewrites `/sitemap.xml` and `/robots.txt` to `/api/sitemap` and `/api/robots`; nested app `sitemap.ts` and `robots.ts` are not proof those handlers are serving the current public domain.

This is a release-critical architecture question: establish which project root is actually deployed for each public hostname before moving routes, adding redirects or claiming the visitor journey works.

## 3. Reconstruction objective

Create one coherent, premium, human-first public experience that makes these points immediately clear:

1. What MindReply does and who it serves.
2. The practical outcome a visitor can expect.
3. How MRagent fits as the first low-friction entry point.
4. When a visitor should request the Website Completion Package.
5. How recurring support fits only when the need repeats.
6. What is available now versus dependent on setup, credentials or verification.
7. How a visitor reaches a human and what information should not be submitted.

Avoid generic technology claims, unsupported automation claims, fabricated testimonials, invented customer metrics, security certifications, unverified integrations, false uptime or revenue statements.

## 4. Proposed information architecture (subject to route and product verification)

- Home — one promise, audience, proof-backed outcomes, primary CTA.
- How it works — clear journey from first read to scoped delivery.
- MRagent — actual capabilities, limits, privacy/receipt behavior, entry action.
- Website Completion — £600 scope, deliverables, exclusions, acceptance criteria, invoice-first request.
- Services — only services with real delivery capability and a defined owner.
- Pricing — free first read, one-off completion package, recurring options only after current availability is verified.
- Trust & Privacy — data handling, retention, contact boundaries and evidence-based claims.
- Contact — tested form, clear handoff, safe-input guidance and response expectations only where verified.
- Legal — terms, privacy, cookies and company details after owner/legal review.
- Status — only evidence-backed service and deployment state; no simulated live indicators.

Do not assume all proposed routes already exist or are safe to expose. Build a route inventory before implementation.

## 5. Design direction to develop with Adobe

Working visual direction: premium editorial product design with calm authority, generous spacing, crisp typography, restrained motion, strong contrast and distinctive visual storytelling. Retain the useful polish of the existing dark system, but remove unnecessary console jargon from visitor-facing copy. The visitor should see a product, not an internal control room.

Adobe Express template discovery was run for a premium website hero/banner. The returned template gallery is available in the conversation; no template has been selected or modified. A search of the connected Creative Cloud asset store for MindReply brand/logo/hero assets returned zero matches. Do not invent an existing logo, brand kit or approved visual asset. Adobe Express is being used for creative exploration and asset production, not as the website hosting or source-code editor.

## 6. Required engineering discovery before implementation

- Crawl the current public domains and record status codes, redirects, canonical tags, page titles, metadata, responsive behavior and all internal/external links.
- Enumerate actual App Router routes and locale variants from the canonical repository.
- Inspect forms, server actions, API routes, checkout links, analytics and third-party scripts. Verify each integration independently.
- Compare public copy with actual application behavior and provider evidence.
- Check accessibility (keyboard, focus, contrast, labels, reduced motion), mobile layouts, performance and SEO.
- Identify stale/duplicate pages and propose redirects only after route ownership and domain mapping are established.
- Establish exact production deployment provider, project, commit/artifact and domain mapping before any release.

## 7. Safety and release boundaries

- Work on this feature branch and use a pull request.
- No production edits, DNS changes, deployments, publishing, checkout activation, Stripe/Supabase writes, secret changes or customer contact.
- Preserve the current production surface until a reviewed replacement is ready.
- Do not claim a route, form, checkout, integration or feature is live without direct runtime evidence.
- Every release candidate must include route tests, accessibility checks, build/test results, screenshot review and rollback instructions.
- Production release requires separate owner authorization after the PR and deployment evidence are reviewed.

## 8. Immediate next deliverables

1. Complete route/domain crawl and route inventory.
2. Produce a unified messaging hierarchy and page-by-page copy contract.
3. Select/approve the Adobe visual direction and create the reusable visual asset set.
4. Implement the homepage and shared navigation/footer first on this branch.
5. Implement product, pricing, agent, contact and trust pages against verified capability contracts.
6. Run validation and stage a preview; no production deployment in this phase.

## Evidence references

- Public homepage: https://mind-reply.com/
- Products: https://web.mind-reply.com/products
- Pricing: https://web.mind-reply.com/pricing
- MRagent: https://web.mind-reply.com/agent
- Contact: https://web.mind-reply.com/contact
- Canonical repository: https://github.com/Mind-Reply/mindreply-app
- Main homepage component: https://github.com/Mind-Reply/mindreply-app/blob/main/apps/web-replycontrol/app/components/PublicHome.tsx
- Commercial layer: https://github.com/Mind-Reply/mindreply-app/blob/main/apps/web-replycontrol/app/components/MindReplyCommercialLayer.tsx
- Root metadata/layout: https://github.com/Mind-Reply/mindreply-app/blob/main/app/layout.tsx
