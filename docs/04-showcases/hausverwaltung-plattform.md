# Showcase: AI Platform for a Hausverwaltung

## Story

A property management company (Hausverwaltung) manages rental buildings and condominium associations (WEG). It serves **two sides**:

- **Landlords / owners / the administrator** (Vermieter, Eigentümer, Verwalter): want efficient processes, cost control and transparency
- **Tenants and owners as residents** (Mieter, Bewohner): want quick answers and easy damage reporting

We show a modern Hausverwaltung website where **AI agents serve residents 24/7** and **ML features support the administrator and landlords** in the background.

**Message for prospects:** "Weniger Anrufe, schnellere Schadensbearbeitung, bessere Entscheidungen auf Basis Ihrer Daten."

## Demo setup

- Route: `/demo/hausverwaltung`: fictional company "Muster Hausverwaltung – Demo" with 3 fictional properties, ~40 units, fictional tenants
- Two views, switchable via a role selector at the top:
  1. **Bewohner-Ansicht** (resident view): public website + assistant + damage-report agent
  2. **Verwalter-Ansicht** (administrator/landlord view): dashboard with tickets, documents, forecasts, alerts
- "Behind the scenes" panel in both views

## Part A – Resident side (agentic AI)

### A1. Resident assistant (RAG)

Answers questions using the Hausverwaltung's documents: house rules (Hausordnung), FAQ, waste collection plan, heating instructions, contact persons, explanation of the utility statement (Nebenkostenabrechnung).

- Retrieval over fictional documents with **source citations** ("Quelle: Hausordnung §4")
- Knows which property the user belongs to (demo: selected via dropdown) → property-specific answers
- Escalates to a human for legal questions, disputes, rent reductions → creates a contact request
- Never gives legal advice; refers to the administrator

### A2. Damage-report agent (Schadensmeldung)

Guides the resident through a structured report instead of an unstructured email.

1. Resident describes the problem in their own words ("Bei mir tropft es von der Decke im Bad")
2. Agent asks targeted follow-up questions (where exactly, since when, is it getting worse, is water running now?)
3. **Emergency detection:** active water leak, gas smell, power failure → immediately shows emergency numbers and instructions ("Hauptwasserhahn schließen"), and tells the user to call 112 or the gas supplier when appropriate. This rule is enforced deterministically by keyword and classification, not only by the prompt.
4. Optional photo upload → image classification suggests damage type (ML/vision); the user confirms
5. Agent creates a **structured ticket**: category, urgency, location, description, photos, availability for craftsman visit
6. Resident gets a confirmation with ticket number

### Tools

| Tool | Purpose |
|------|---------|
| `search_documents` | RAG retrieval over property documents |
| `get_property_info` | Contacts, waste schedule, caretaker (Hausmeister) |
| `classify_damage` | Category + urgency from text (and image) |
| `create_ticket` | Structured damage ticket (requires UI confirmation) |
| `get_emergency_contacts` | Emergency numbers per category and property |
| `request_callback` | Contact request to administrator |

## Part B – Administrator & landlord side (classic ML + AI support)

Dashboard features, each with a clear "how it works" explanation:

| Feature | Technique | What it shows |
|---------|-----------|---------------|
| **Ticket inbox with triage** | LLM classification + rules | Incoming damage tickets sorted by urgency, suggested trade (plumber, electrician), duplicate detection (same leak reported by 3 tenants) |
| **Craftsman assignment suggestion** | Rules + ranking | Suggests contractor based on trade, location, past response time; administrator decides |
| **Invoice / document extraction** | Document AI (LLM or OCR + extraction model) | Upload of a craftsman invoice → extracted amount, VAT, date, property, cost type (umlagefähig yes/no for the utility statement) → human review |
| **Cost forecast** | Time-series forecasting (e.g. gradient boosting / Prophet-style model) | Forecast of operating costs per property for the next 12 months; input for the annual budget (Wirtschaftsplan) |
| **Consumption anomaly detection** | Anomaly detection on (simulated) meter data | Alerts like "Wasserverbrauch Haus B +180 % seit Dienstag: möglicher Rohrbruch" |
| **Maintenance planning** | Rules + simple predictive model | Upcoming maintenance (heating service, elevator inspection) and risk score per asset based on age and ticket history |
| **Communication assistant** | LLM drafting | Drafts replies to tenants and notices (e.g. water shut-off announcement); administrator edits and sends |
| **Owner report** | LLM summarisation over structured data | Monthly summary for landlords: tickets, costs vs. budget, notable events |

All ML features run on **synthetic data** generated for the demo (documented generator script, reproducible).

### Deliberately excluded

- **Tenant screening / credit scoring** of applicants: high-risk area under the EU AI Act (Annex III, creditworthiness of natural persons) and sensitive under AGG/DSGVO. We do not showcase this; the case page can mention it as a topic for careful consulting.
- Automated decisions with legal effect on tenants (Art. 22 DSGVO): every decision stays with a human.

## Data model (demo)

Properties → buildings → units → residents (fictional) · tickets · documents (Hausordnung, FAQ, invoices) · contractors · meter readings (synthetic time series) · cost bookings (synthetic, 3 years).

## Evaluation

| Component | Metric | Target |
|-----------|--------|--------|
| Resident assistant | Answer correctness on 50 Q&A pairs, citations present | ≥ 90 % / 100 % |
| Damage agent | Correct category + urgency on 60 scripted reports | ≥ 90 % |
| Emergency detection | Recall on emergency scenarios | 100 % (deterministic rule + model) |
| Invoice extraction | Field-level accuracy on 30 synthetic invoices | ≥ 95 % |
| Cost forecast | MAPE on holdout year | report value, compare to naive baseline |
| Anomaly detection | Precision/recall on injected anomalies | report values |

## Case page outline (`/projekte/hausverwaltung-ki`)

Ausgangslage (phone and email overload, manual invoice handling, reactive maintenance) → Lösung for residents → Lösung for administrators/landlords → Live demo (role switch) → Technik (diagram: website + agents → ticket system/ERP integration; ML pipeline: data → features → model → dashboard) → Datenschutz & AI Act notes → Nutzen (estimated) → Integration with existing property management software via API/export (e.g. common German Hausverwaltung software: `TBD` after research) → CTA

## Phasing

1. Resident assistant + damage agent (agentic part)
2. Ticket inbox + invoice extraction
3. Forecast + anomaly detection + owner report
