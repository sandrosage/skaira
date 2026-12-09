# Project Overview

## Purpose

SKAIRA (Sage-und-Krüger GbR) builds digital solutions for KMU: websites and digital products, automations and process optimisation, AI solutions and ML, plus cloud operation and consulting. AI is our particular strength, not our only topic. See [positioning](../02-offering/positioning.md) and [brand](../02-offering/brand.md).

The website at **skaira.de** must:

1. **Generate leads:** KMU decision makers book an initial consultation (Erstgespräch) or request a quote.
2. **Prove competence by showing, not telling:** interactive showcases (AI agents, ML features) that visitors can try.
3. **Make the offer easy to buy:** clear services and fixed-scope packages with transparent price ranges.
4. **Build trust:** real people, clear process, data protection and EU AI Act awareness, references.
5. **Be a reference itself:** fast, accessible, privacy-friendly website with a built-in AI assistant.

## Target audiences

| Audience | Situation | What they need from the site | Primary pages |
|----------|-----------|------------------------------|---------------|
| Owner / Geschäftsführer of a small company (5–50 staff) | "We lose time on manual work" / "We should do something with AI, but what?" | Concrete examples from similar companies, costs, low-risk start | Startseite, Projekte, Pakete, Erstgespräch |
| Business owner needing a new website or digital product (restaurant, Hausverwaltung, craft business) | Old or no website, orders/requests by phone and email | Modern website with smart features, price, timeline | Websites & digitale Produkte, Showcases, Pakete |
| Office / operations lead | Too many manual steps, Excel lists, paper forms | Automation examples, integration with existing tools | Automatisierung & Prozessoptimierung, Projekte |
| Head of IT / digitalisation in a mid-sized company (50–500 staff) | Has use cases, lacks capacity or ML know-how | Technical depth, architecture, cloud, security, operation | KI-Lösungen, Cloud & Betrieb, Vorgehen |
| Partner agencies / freelancers | Need AI or automation expertise for their clients | Collaboration model | Über uns, Kontakt |

## Goals & success metrics

| Goal | Metric | Target (6 months after launch) |
|------|--------|--------------------------------|
| Leads | Booked Erstgespräche + quote requests | `TBD` per month |
| Engagement with showcases | Share of visitors who start a demo | `TBD` % |
| Showcase → lead | Leads whose session included a demo | Track |
| Performance | Core Web Vitals | All "good" (mobile) |
| Accessibility | WCAG 2.2 AA | No serious axe violations |
| Visibility | Rankings for "Prozessautomatisierung KMU", "KI Agent für Unternehmen", "Website erstellen lassen [Region]", etc. | Top 10 for priority keywords |
| AI cost | Monthly LLM cost of public demos + assistant | Below `TBD` € with hard caps |

## Scope

### Phase 1 – MVP (launch)

- Marketing pages: Startseite, Leistungen (+ detail pages), Pakete, Projekte/Showcases, Vorgehen, Über uns, Kontakt, Impressum, Datenschutz
- Showcase pages with case write-ups and **at least one live interactive demo** (the lunch order agent)
- Erstgespräch booking (calendar tool) + contact/quote form
- Privacy-friendly analytics
- Content editable by the partners (MDX in Git is enough for two technical founders, see ADR-002)

### Phase 2

- Live Hausverwaltung showcase (agent + ML features)
- Website assistant (AI chat on our own site, answers about our offer, books appointments)
- Insights/blog
- English version

### Out of scope

- Client portal / project dashboards
- Online shop with checkout (packages are sold after a consultation, not via cart)

## Constraints

- **Legal:** German/EU law: DDG Impressum (GbR specifics), DSGVO, TDDDG, EU AI Act transparency for our own chat demos. See [legal](../07-legal/legal-compliance.md).
- **Budget:** two-person company; prefer low running costs and services with free/low tiers; hard spending limits for LLM usage.
- **Abuse:** public AI demos attract prompt injection and cost abuse. They need rate limits, budgets and guardrails (see [AI architecture](../06-tech/ai-architecture.md)).
- **Data:** demos use **fictional data only**; no visitor personal data is stored beyond what is needed.

## Stakeholders

| Role | Person | Responsibility |
|------|--------|----------------|
| Partner | Sage (`TBD` full name/role) | `TBD` |
| Partner | Krüger (`TBD` full name/role) | `TBD` |
| Copy / content | `TBD` | Texts, case studies |
| Design | `TBD` (in-house or freelancer) | Brand, logo, UI |
| Legal review | `TBD` | Impressum, Datenschutz, AGB/contracts |
