# Open Questions

`P0` blocks implementation; `P1` is needed before launch.

## Company & legal

| # | Prio | Question | Answer |
|---|------|----------|--------|
| L1 | P0 | Exact company name and spelling for the brand | **Decided:** brand SKAIRA, legal name Sage-und-Krüger GbR (see [brand](../02-offering/brand.md)). Open: spelling in running text, trademark check |
| L2 | P0 | Full names of both partners (Gesellschafter) and who represents the GbR (required in the Impressum) | |
| L3 | P0 | Registered address of the GbR (a business address, not a P.O. box) | |
| L4 | P1 | Is the GbR registered in the Gesellschaftsregister (eGbR, since MoPeG 2024)? Register number? | |
| L5 | P1 | VAT ID (USt-IdNr.)? Kleinunternehmerregelung or regular VAT? (affects how prices are shown) | |
| L6 | P1 | Professional liability insurance (IT-Haftpflicht / Vermögensschadenhaftpflicht)? | |
| L7 | P1 | Do we sell to consumers (B2C) at all, or B2B only? (affects price display, BFSG, withdrawal rights) | |

## Offering

| # | Prio | Question | Answer |
|---|------|----------|--------|
| O1 | P0 | Final list of services and which ones we want to lead with | Six service lines drafted in [services](../02-offering/services.md); confirm order and wording |
| O2 | P0 | Region: Germany-wide remote, or a focus region for local SEO? | |
| O3 | P0 | Are prices shown publicly ("ab … €") or only on request? | |
| O4 | P1 | Day rate / project pricing model; maintenance retainer prices | |
| O5 | P1 | Preferred industries (Gastronomie, Immobilien, Handwerk, Handel, Produktion …)? | |
| O6 | P1 | Real references or client logos we may show (written consent)? | |
| O7 | P1 | Certifications (cloud certifications such as AWS/Azure/GCP, others) and partner programmes | |
| O8 | P1 | Which clouds and AI providers do we support / recommend (Azure, AWS, GCP, EU clouds; Anthropic, OpenAI, Mistral, open-weight models)? | |

## Brand & content

| # | Prio | Question | Answer |
|---|------|----------|--------|
| C1 | P0 | Logo and colours existing, or to be created? | |
| C2 | P0 | Website language: German only at launch, or DE + EN? | |
| C3 | P1 | Professional photos of both partners? | |
| C4 | P1 | Tone: "Sie" or "du"? (KMU audience → recommendation: "Sie") | |

## Technical

| # | Prio | Question | Answer |
|---|------|----------|--------|
| T1 | P0 | Domain(s) owned? | **Decided:** `skaira.de` (primary), `sage-krueger.de` (+ `sage-und-krueger.de`) as redirects. Free at DENIC on 2026-12-09; registration pending |
| T2 | P0 | Hosting preference: Vercel, own EU cloud, existing infrastructure? | |
| T3 | P0 | LLM provider and region for public demos (see ADR-004) | |
| T4 | P1 | Monthly budget cap for LLM usage of public demos | |
| T5 | P1 | Calendar/booking tool (Cal.com, Microsoft Bookings, Calendly …) | |
| T6 | P1 | Email provider for the company (Microsoft 365, Google Workspace …) | |
