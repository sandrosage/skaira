# Projekte & Showcases (`/projekte`, `/projekte/[slug]`)

## Overview page

- Intro: "Ausprobieren statt nur lesen"
- Filter chips (optional): KI-Agent · Machine Learning · Website · Branche
- Cards: image/screenshot, title, industry, tags, "Demo starten" + "Case lesen"
- Label each card **"Showcase / Demo"** or **"Kundenprojekt"** (real client, with consent)

## Case page template

Structure from [content guidelines](../content-guidelines.md#case-study-structure-projekte):

1. Hero: title, industry, tags, **"Live-Demo starten"** button
2. Ausgangslage (problem)
3. Lösung (features, screenshots, short video/GIF)
4. Live demo: embedded or linked to `/demo/...`
5. Technik: architecture diagram, stack, AI approach (agentic vs. ML), data protection notes
6. Nutzen: expected benefits (clearly labelled as estimates for showcases)
7. Übertragbar auf: other industries
8. CTA: "So etwas für Ihr Unternehmen?" → Erstgespräch

## Initial cases

| Slug | Title (DE) | Spec |
|------|-----------|------|
| `lunch-order-agent` | Bestell-Agent für Restaurants: Mittagstisch per Chat bestellen | [lunch-order-agent.md](../../04-showcases/lunch-order-agent.md) |
| `hausverwaltung-ki` | KI-Plattform für Hausverwaltungen: Assistent für Mieter, Datenanalyse für Vermieter | [hausverwaltung-plattform.md](../../04-showcases/hausverwaltung-plattform.md) |

Later: the website itself ("Diese Website: KI-Assistent mit RAG"), real client projects.

## Data source

MDX file per case in `content/projekte/` with frontmatter (title, slug, industry, tags, type: showcase|client, demoUrl, cover, publishedAt).

## Acceptance criteria

- [ ] Showcases are clearly marked as demos with fictional data
- [ ] Architecture diagrams are accessible (alt text or text description)
- [ ] Each case links to the matching service and package
