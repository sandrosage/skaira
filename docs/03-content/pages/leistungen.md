# Leistungen (`/leistungen` + detail pages)

Content source for all services: [02-offering/services.md](../../02-offering/services.md).

## Overview `/leistungen`

- Intro: "Wir digitalisieren, automatisieren und bauen – mit KI, wo sie sich lohnt."
- 6 service cards, each with: icon, title, one-line benefit, 3 bullet points, link
- Helper "Wo stehen Sie?" (where are you?) with entry points:
  - *Unsere Website ist veraltet* → Websites & digitale Produkte
  - *Wir verlieren Zeit mit manueller Arbeit* → Automatisierung & Prozessoptimierung
  - *Wir haben eine konkrete KI-Idee* → KI-Lösungen / Machine Learning
  - *Wir wissen noch nicht, wo wir anfangen sollen* → Beratung & Strategie
  - *Wir haben etwas gebaut, das stabil laufen muss* → Cloud & Betrieb
- CTA band

## Detail page template

All six pages share one `ServicePage` layout; content comes from typed content files (MDX/JSON).

1. **Hero:** H1 + benefit + CTA "Erstgespräch buchen" (pre-selects topic, e.g. `?thema=automatisierung`)
2. **Typische Einsatzfälle:** 4–6 use-case cards with an industry example each
3. **Leistungsumfang:** what exactly we deliver (list)
4. **Showcase:** matching demo/case with link (see mapping in [services](../../02-offering/services.md#service--showcase-mapping))
5. **Vorgehen:** short process for this service
6. **Technologien:** logos/list (for IT readers), only what we actually use: e.g. TypeScript, Next.js, Python, n8n/Make/Power Automate, LLM APIs, scikit-learn, Docker, Terraform, cloud providers
7. **Passende Pakete:** 1–2 package cards
8. **FAQ:** 4–6 questions per service (e.g. "Was kostet eine Website?", "Welche Systeme können Sie verbinden?", "Sind unsere Daten sicher?", "Fällt das unter den AI Act?")
9. **CTA band**

## Page titles

| Route | Title |
|-------|-------|
| `/leistungen/web-produkte` | `Websites & digitale Produkte für KMU \| SKAIRA` |
| `/leistungen/automatisierung` | `Prozessautomatisierung & Prozessoptimierung \| SKAIRA` |
| `/leistungen/ki-loesungen` | `KI-Lösungen & KI-Agenten entwickeln lassen \| SKAIRA` |
| `/leistungen/machine-learning` | `Machine Learning & Datenanalyse für den Mittelstand \| SKAIRA` |
| `/leistungen/cloud-betrieb` | `Cloud-Hosting, Betrieb & Wartung \| SKAIRA` |
| `/leistungen/beratung` | `Digitalisierungs- & KI-Beratung für KMU \| SKAIRA` |

## Acceptance criteria

- [ ] One layout component; pages differ only in content data
- [ ] `Service` + `FAQPage` JSON-LD
- [ ] Every service page links to at least one showcase and one package
