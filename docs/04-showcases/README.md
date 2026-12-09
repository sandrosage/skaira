# Showcases

Showcases are **working demos with fictional data** that prove what we build. Each showcase has:

1. A **live demo** under `/demo/<name>`: a realistic, fictional customer website/app
2. A **case page** under `/projekte/<slug>`: problem, solution, architecture, benefits
3. An **evaluation set** that runs in CI so the demo's quality is measured, not assumed
4. **Guardrails & cost limits**: public demos are attack surfaces

| Showcase | Type | Demonstrates | Phase | Spec |
|----------|------|--------------|-------|------|
| Lunch order agent ("Mittagstisch-Agent") | Agentic AI, customer-facing | Agent with tools guiding a user through an ordering process; website integration | 3 (MVP) | [lunch-order-agent.md](lunch-order-agent.md) |
| Hausverwaltung AI platform | Agentic AI + classic ML, two-sided | Tenant/owner assistant, damage-report agent, landlord dashboard with ML (extraction, forecasting, anomalies) | 5 | [hausverwaltung-plattform.md](hausverwaltung-plattform.md) |
| Website assistant (our own) | RAG assistant + booking tool | Dogfooding: answers questions about our services and books Erstgespräche | 6 | [website-assistant.md](website-assistant.md) |

## Shared rules for all demos

- **Fictional brands only.** Invent names (e.g. "Trattoria Bellavista Demo", "Muster Hausverwaltung Demo"); no real companies, logos or people.
- **Visible "Demo" label** on every demo page and in the chat header.
- **AI disclosure:** the chat states it is an AI (EU AI Act Art. 50, see [legal](../07-legal/legal-compliance.md#eu-ai-act)).
- **No real transactions:** no payments, no real orders, no emails to third parties. Side effects are simulated and shown in an "Was im Hintergrund passiert" (behind the scenes) panel.
- **No personal data:** a notice asks users not to enter real personal data; inputs are not stored beyond the session except anonymised metrics.
- **Reset:** a "Demo zurücksetzen" button restores the initial state.
- **"Behind the scenes" panel (toggle):** shows tool calls, structured data and ML outputs. This is what impresses technical visitors.
- **Shared infrastructure:** one chat UI component, one agent backend module, one guardrail/rate-limit layer, shared eval runner (see [AI architecture](../06-tech/ai-architecture.md)).
