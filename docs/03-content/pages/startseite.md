# Startseite (`/`)

## Purpose

In five seconds: *what* we do (digital solutions for KMU: websites, automation, AI), *what makes it believable* (live demos), *what to do next* (book an Erstgespräch).

## URL & meta

- Title: `SKAIRA – Websites, Automatisierung & KI für den Mittelstand`
- Description (≤ 155 chars): `TBD`

## Sections

0. **Intro animation (first visit only):** SKAIRA unfolds to "Sage · Krüger · AI · Realisierung · Automatisierung" and settles into the header logo. Non-blocking, ≤ 2 s, skipped with reduced motion. Spec: [brand](../../02-offering/brand.md#logo-unfold-animation-spec)
1. **Hero**
   - H1, e.g. "Digitale Lösungen, die in Ihrem Unternehmen wirklich arbeiten."
   - Subline: "Websites, digitale Produkte, Automatisierungen und KI-Anwendungen – von der Idee bis zum sicheren Betrieb. Für kleine und mittlere Unternehmen."
   - Primary CTA: "Erstgespräch buchen"; secondary CTA: "Live-Demo ausprobieren" → lunch order demo
   - Visual: **embedded mini demo** (animated or interactive chat preview of the order agent) instead of a stock image
2. **Problem → solution strip:** 3–4 typical KMU problems with our answer (from [positioning](../../02-offering/positioning.md))
3. **Services:** 6 cards linking to service pages
4. **Showcases:** 2 large cards (Lunch order agent, Hausverwaltung KI) with "Demo starten" and "Case lesen"
5. **How we work:** 4–5 step timeline (Erstgespräch → Analyse → Prototyp/Starter → Umsetzung → Betrieb)
6. **Why us:** differentiators (we build, not just advise; AI where it pays off; KMU-sized; compliance built in)
7. **Packages teaser:** 3 entry packages with "ab" prices
8. **Trust:** partner photos and short bios, tech logos (cloud/AI platforms we work with), references once available
9. **Final CTA band:** "Lassen Sie uns herausfinden, wo Digitalisierung und KI Ihnen helfen." + booking button

## Components

`Hero`, `DemoPreview`, `ProblemSolutionGrid`, `ServiceCard`, `ShowcaseCard`, `ProcessSteps`, `FeatureList`, `PackageCard`, `FounderCard`, `LogoRow`, `CtaBand`

## Acceptance criteria

- [ ] Both CTAs visible above the fold on mobile
- [ ] Hero demo preview does not hurt LCP (static or lazy-hydrated; real chat only loads on interaction)
- [ ] `Organization` + `ProfessionalService` JSON-LD
- [ ] Lighthouse mobile performance ≥ 90
