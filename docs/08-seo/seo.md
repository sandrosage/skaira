# SEO & Marketing

## Keyword clusters (validate in Phase 0)

| Cluster | Examples | Target page |
|---------|----------|-------------|
| Brand | SKAIRA, Skaira, Sage Krüger | Startseite |
| Web | Website erstellen lassen KMU, Webentwicklung Mittelstand, Web-App entwickeln lassen | `/leistungen/web-produkte` |
| Automation | Prozesse automatisieren, Prozessautomatisierung KMU, n8n Agentur, Workflow Automatisierung | `/leistungen/automatisierung` |
| AI solutions | KI-Agent entwickeln lassen, KI-Chatbot für Unternehmen, KI-Assistent Website | `/leistungen/ki-loesungen` |
| ML | Machine Learning Dienstleister, Prognosemodell erstellen lassen, Dokumentenerkennung KI | `/leistungen/machine-learning` |
| Cloud/operations | Cloud Hosting KMU, KI in der Cloud betreiben, Wartung Webanwendung | `/leistungen/cloud-betrieb` |
| Consulting | Digitalisierungsberatung KMU, KI-Beratung Mittelstand | `/leistungen/beratung` |
| Industry | Online Bestellsystem Restaurant, Hausverwaltung digitalisieren, KI Hausverwaltung | case pages |
| Compliance (informational) | AI Act KMU, KI Schulung Pflicht Art. 4, Chatbot DSGVO | insights |
| Local (if focus region) | Digitalagentur [Stadt/Region], KI-Beratung [Stadt/Region] | Startseite / location section |

## On-page

- [ ] Unique title (≤ 60 chars) and description (≤ 155) via `generateMetadata`
- [ ] One H1 with main keyword; descriptive headings
- [ ] Canonical URLs, no trailing slash, `hreflang` once EN exists
- [ ] OG images per page (auto-generated with `next/og` using title + brand)
- [ ] Internal links: service ↔ case ↔ package ↔ insight
- [ ] `sitemap.xml`, `robots.txt`
- [ ] Demo pages: decide `index` vs. `noindex` (`TBD`). Recommendation: index the case pages, `noindex` the fictional demo sites to avoid confusing search engines with fake businesses.

## Structured data (JSON-LD)

| Type | Where |
|------|-------|
| `Organization` + `ProfessionalService` | Global / Startseite |
| `Person` (partners) | Über uns, articles |
| `Service` | Service pages |
| `Offer` (optional) | Pakete |
| `FAQPage` | Service pages, Pakete |
| `BreadcrumbList` | Subpages |
| `Article` | Insights |

## Performance targets

LCP < 2.5 s, INP < 200 ms, CLS < 0.1 (mobile, p75). Chat widgets load on interaction only.

## Off-page & marketing

- [ ] **LinkedIn** company page + partner profiles; post each new showcase/insight with a short demo video
- [ ] Google Business Profile (if there is a business address that may be shown)
- [ ] Listings: relevant directories for IT service providers / AI agencies, chamber (IHK) member directories
- [ ] Talks/meetups (local digital or industry associations, restaurant/property associations for the showcases)
- [ ] Demo videos (60–90 s) for each showcase: used on case pages, LinkedIn, YouTube (embed after consent)
- [ ] Ask happy clients for reviews/testimonials

## Measurement

- Search Console + Bing Webmaster Tools
- Plausible goals: see analytics events in [forms & integrations](../06-tech/forms-integrations.md#analytics-events-no-personal-data)
- Monthly review: top queries, pages, demo → lead conversion
