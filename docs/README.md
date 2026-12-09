# SKAIRA – Website Documentation

Planning documentation for the website of **SKAIRA** (legal entity: Sage-und-Krüger GbR) at **skaira.de**. SKAIRA builds digital solutions for small and medium-sized companies (KMU), with AI as its particular strength. The website sells our services and packaged offers, shows what we can build through live showcases, and generates qualified leads.

> **Status:** Planning. Items marked `TBD` need a decision from the partners before implementation. Brand decisions: [02-offering/brand.md](02-offering/brand.md).

## What we offer (short)

- **Websites & digital products:** websites, web apps, portals, MVPs
- **Automation & process optimisation:** process analysis, workflow automation, system integration, digitising paper/email processes
- **AI solutions & agents:** assistants and agents with tool access, RAG over company knowledge
- **Machine learning & data:** forecasting, classification, anomaly detection, document extraction
- **Cloud & operations:** hosting, monitoring, maintenance, MLOps/LLMOps
- **Consulting & strategy:** digitalisation and AI potential analysis, EU AI Act readiness, training

## Structure

| # | Section | Contents |
|---|---------|----------|
| 01 | [Project](01-project/) | [Overview & goals](01-project/overview.md), [Roadmap](01-project/roadmap.md), [Open questions](01-project/open-questions.md) |
| 02 | [Offering](02-offering/) | [Brand: SKAIRA](02-offering/brand.md), [Positioning & target group](02-offering/positioning.md), [Services](02-offering/services.md), [Packages & pricing model](02-offering/packages.md) |
| 03 | [Content](03-content/) | [Sitemap](03-content/sitemap.md), [Content guidelines](03-content/content-guidelines.md), [Page specs](03-content/pages/) |
| 04 | [Showcases](04-showcases/) | [Lunch order agent](04-showcases/lunch-order-agent.md), [Hausverwaltung AI platform](04-showcases/hausverwaltung-plattform.md), [Website assistant (our own)](04-showcases/website-assistant.md) |
| 05 | [Design](05-design/) | [Design system](05-design/design-system.md), [UX & accessibility](05-design/ux-accessibility.md) |
| 06 | [Tech](06-tech/) | [Tech stack](06-tech/tech-stack.md), [Architecture](06-tech/architecture.md), [AI architecture](06-tech/ai-architecture.md), [Forms & integrations](06-tech/forms-integrations.md), [Decision log](06-tech/decisions.md) |
| 07 | [Legal](07-legal/) | [Legal & compliance: Impressum (GbR), DSGVO, EU AI Act, contracts](07-legal/legal-compliance.md) |
| 08 | [SEO](08-seo/) | [SEO & marketing](08-seo/seo.md) |
| 09 | [Operations](09-operations/) | [Testing & QA](09-operations/testing-qa.md), [Deployment](09-operations/deployment.md), [Launch checklist](09-operations/launch-checklist.md) |

## Conventions

- **Docs language:** English. **Website language:** German first (`de-DE`), English as a second language later (see [open questions](01-project/open-questions.md)).
- **URLs:** German, lowercase, hyphenated, no umlauts (`/leistungen/ki-loesungen`).
- **Naming:** "SKAIRA" is the brand used on the website; "Sage-und-Krüger GbR" is the legal name (Impressum, contracts, invoices).
- **Decisions:** logged in [06-tech/decisions.md](06-tech/decisions.md).
- **Dogfooding:** the website itself is a reference. Whatever we claim (performance, accessibility, privacy-friendly AI), the site must demonstrate.
- **Keep docs current:** when implementation differs from the plan, update the doc in the same change.

## Glossary

| Term | Meaning |
|------|---------|
| KMU | Kleine und mittlere Unternehmen: small and medium-sized enterprises (SMEs) |
| Agentic AI / AI agent | LLM-based system that plans and calls tools (APIs, databases) to complete tasks, not just answer text |
| Classic ML | Statistical/ML models trained on the company's own data (forecasting, classification, regression, anomaly detection) |
| RAG | Retrieval-augmented generation: the model answers from retrieved company documents |
| MLOps / LLMOps | Practices for deploying, monitoring and updating ML/LLM systems in production |
| PoC | Proof of concept: small, time-boxed prototype that proves feasibility |
| Showcase | Interactive demo on our website with fictional data, plus a written case description |
| EU AI Act | EU regulation (EU) 2024/1689 on artificial intelligence |
