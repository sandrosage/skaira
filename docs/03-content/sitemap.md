# Sitemap & Navigation

## Page tree

```
/                                         Startseite
├── /leistungen                           Leistungen (overview)
│   ├── /leistungen/web-produkte          Websites & digitale Produkte
│   ├── /leistungen/automatisierung       Automatisierung & Prozessoptimierung
│   ├── /leistungen/ki-loesungen          KI-Lösungen & Agenten
│   ├── /leistungen/machine-learning      Machine Learning & Datenanalyse
│   ├── /leistungen/cloud-betrieb         Cloud & Betrieb
│   └── /leistungen/beratung              Beratung & Strategie
├── /pakete                               Pakete & Preise
├── /projekte                             Projekte & Showcases (overview)
│   ├── /projekte/lunch-order-agent       Case: Bestell-Agent für Restaurants
│   └── /projekte/hausverwaltung-ki       Case: KI-Plattform für Hausverwaltungen
├── /demo                                 Live demos (sandboxed, noindex or indexed: TBD)
│   ├── /demo/restaurant                  Fictional restaurant site with order agent
│   └── /demo/hausverwaltung              Fictional Hausverwaltung site + landlord dashboard
├── /vorgehen                             So arbeiten wir (process)
├── /ueber-uns                            Über uns
├── /insights                             Insights / Blog (Phase 6)
│   └── /insights/[slug]
├── /kontakt                              Kontakt + Erstgespräch buchen
├── /impressum                            Impressum
├── /datenschutz                          Datenschutzerklärung
├── /ki-transparenz                       How we use AI on this site (optional, recommended)
└── /danke                                Thank-you page (noindex)
```

Page specs: [pages/](pages/). Showcase specs: [04-showcases](../04-showcases/).

## Primary navigation

0. Logo **SKAIRA** (link to Startseite; unfold animation on hover/focus, see [brand](../02-offering/brand.md#logo-unfold-animation-spec))
1. Leistungen (mega menu with the 6 services + short descriptions)
2. Projekte
3. Pakete
4. Vorgehen
5. Über uns
6. **CTA button:** "Erstgespräch buchen" → `/kontakt#termin`

Secondary: Insights (once there is content), language switch (once EN exists).

## Footer

- Short claim + contact (`hallo@skaira.de` or similar, phone, location)
- "SKAIRA ist eine Marke der Sage-und-Krüger GbR"
- Links: Leistungen, Projekte, Pakete, Vorgehen, Über uns, Insights
- Social: LinkedIn (company + partners), GitHub (optional)
- Impressum · Datenschutz · KI-Transparenz · Cookie-Einstellungen (only if needed)

## Key user journeys

| Journey | Entry | Path | Conversion |
|---------|-------|------|------------|
| Curious owner | LinkedIn post / Google "Digitalisierung kleine Unternehmen" | Startseite → Projekte → try demo → Pakete | Erstgespräch booked |
| Office lead with manual work | Google "Prozesse automatisieren KMU" | Automatisierung & Prozessoptimierung → case → Automatisierungs-Paket | Erstgespräch booked |
| Restaurant owner | Google "Online Bestellung Restaurant" | Case lunch agent → demo → Website + KI package | Quote request |
| Hausverwaltung | Google "Hausverwaltung digitalisieren" | Case Hausverwaltung → demo → Beratung & Strategie | Erstgespräch |
| IT lead | Google "LLM Agent Entwicklung Mittelstand" / insight article | Insights → KI-Lösungen → Cloud & Betrieb → Vorgehen | Contact form |
