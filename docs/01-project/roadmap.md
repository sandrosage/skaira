# Roadmap & Milestones

Phases run in order. A phase is done when its exit criteria are met.

## Phase 0 – Positioning & decisions

- [x] Brand name decided: **SKAIRA** (see [brand](../02-offering/brand.md))
- [ ] **Register domains now:** `skaira.de`, `sage-krueger.de`, `sage-und-krueger.de`
- [ ] Trademark search for SKAIRA (DPMA, EUIPO; classes 35/42)
- [ ] Answer remaining P0 [open questions](open-questions.md): legal data, website language(s), prices
- [ ] Sharpen [positioning](../02-offering/positioning.md) and confirm the six service lines
- [ ] Define [packages](../02-offering/packages.md) and price ranges
- [ ] Decide ADR-001 to ADR-005 (framework, content, hosting, LLM provider/region, agent hosting)
- [ ] Brand basics: logo/wordmark, colours, unfold animation concept (see [brand](../02-offering/brand.md#logo-unfold-animation-spec), [design system](../05-design/design-system.md))
- [ ] Review 5 competitor sites (web agencies, automation and AI providers targeting KMU in DACH)

**Exit:** Positioning one-pager agreed; ADRs accepted; domains registered; trademark check done.

## Phase 1 – Foundation

- [x] Repository setup (Next.js 16, TypeScript, Tailwind 4, ESLint; npm instead of pnpm for now)
- [ ] CI (lint, typecheck, test, build) + preview deployments
- [x] Design tokens (palette A) + liquid glass + first components
- [x] Layout: header (floating liquid glass), mobile navigation, footer, CTA "Erstgespräch buchen"
- [x] SKAIRA unfold intro animation (non-blocking, reduced-motion aware); logo is a working version
- [x] Startseite v1 (hero with glass demo card, services, showcases, process, CTA)

**Exit:** Page shell deployed to preview URL.

## Phase 2 – Marketing pages

- [ ] Startseite
- [ ] Leistungen overview + 6 detail pages
- [ ] Pakete
- [ ] Vorgehen (process)
- [ ] Über uns
- [ ] Kontakt + Erstgespräch booking
- [ ] Impressum, Datenschutz

**Exit:** All pages with near-final copy on staging.

## Phase 3 – Showcase 1: Lunch order agent

- [ ] Fictional demo restaurant website (separate route or subdomain)
- [ ] Agent backend: menu tools, cart, pickup slots, order summary (no real payment)
- [ ] Chat UI widget
- [ ] Guardrails, rate limiting, cost cap, AI disclosure
- [ ] Evaluation set + automated eval run in CI
- [ ] Case write-up page

**Exit:** Demo is public on staging, passes eval threshold and abuse tests. See [spec](../04-showcases/lunch-order-agent.md).

## Phase 4 – Launch

- [ ] SEO basics, structured data, sitemap
- [ ] Analytics
- [ ] Accessibility, performance and security review
- [ ] Legal review
- [ ] Go-live per [launch checklist](../09-operations/launch-checklist.md)

**Exit:** Site live, monitoring active.

## Phase 5 – Showcase 2: Hausverwaltung AI platform

- [ ] Fictional property management website with tenant/owner assistant and damage-report agent
- [ ] Landlord dashboard with ML features (document extraction, cost forecast, anomaly detection)
- [ ] Case write-up

See [spec](../04-showcases/hausverwaltung-plattform.md).

## Phase 6 – Website assistant, insights, English

- [ ] AI assistant on our own site (RAG over our content + appointment booking), see [spec](../04-showcases/website-assistant.md)
- [ ] Insights/blog with first 4–6 articles
- [ ] English version

## Ongoing

- Monthly: new insight article, showcase eval run, cost review, dependency updates
- Quarterly: update case studies with real client projects (with consent)
