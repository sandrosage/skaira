# Architecture

## Overview

```
                         ┌──────────────────────────────────────────┐
  Visitor ──────────────▶│ Next.js app                               │
                         │  • Marketing pages (static, MDX)          │
                         │  • /demo/* pages (client chat widgets)    │
                         │  • /api/contact (form)                    │
                         │  • /api/chat/[agent] (SSE streaming)      │
                         └───────┬──────────────────┬───────────────┘
                                 │                  │
                     form emails │                  │ agent requests
                                 ▼                  ▼
                        Email provider     ┌──────────────────────────┐
                                           │ Agent layer               │
                                           │  guardrails · rate limit  │
                                           │  cost cap · tool registry │
                                           └───┬──────────┬───────────┘
                                               │          │
                                    LLM API ◀──┘          └──▶ Tools
                                  (ADR-004/005)               • Demo DB (Postgres: menu, cart,
                                                                tickets, documents + pgvector)
                                                              • ML service (Python/FastAPI)
                                                              • Calendar API (assistant)
```

- Marketing pages are **statically generated**; no server cost per view.
- Chat/agent endpoints are the only dynamic, costly parts; they are isolated behind guardrails and limits.
- The **ML service** is only needed for the Hausverwaltung showcase (Phase 5).
- Details of the agent layer: [ai-architecture.md](ai-architecture.md).

## Repository structure (proposal: monorepo)

```
/
├── docs/                         # this documentation
├── apps/
│   └── web/                      # Next.js website + demos
│       ├── src/app/
│       │   ├── (site)/           # marketing pages
│       │   ├── demo/restaurant/  # fictional restaurant site
│       │   ├── demo/hausverwaltung/
│       │   └── api/              # contact, chat/[agent], revalidate
│       ├── src/components/       # ui/, layout/, sections/, chat/, dashboard/
│       ├── src/lib/              # config, seo, forms
│       └── content/              # MDX: pages, projekte, insights, packages.json
├── packages/
│   ├── agents/                   # agent definitions, prompts, tools, guardrails (TS)
│   ├── chat-ui/                  # reusable ChatWidget (also embeddable as script)
│   └── evals/                    # eval runner + datasets per agent
├── services/
│   └── ml/                       # Python FastAPI: forecasting, anomalies, extraction
├── infra/                        # Terraform, Docker compose, deployment config
└── .github/workflows/
```

Start simpler if preferred: a single Next.js app with `src/agents/` and add `packages/` once a second consumer exists. Decide in ADR-001.

## Central configuration

- Company data (name, partners, address, email, social links) in one file `content/site.ts`, used by header, footer, Impressum, JSON-LD
- Packages in `content/packages.json`, used on `/pakete`, service pages, Startseite and the website assistant tool

## Environment variables (draft)

| Variable | Purpose |
|----------|---------|
| `SITE_URL` | Canonical URL |
| `ANTHROPIC_API_KEY` (or provider equivalent) | LLM access (server only) |
| `LLM_DAILY_BUDGET_EUR` | Global cost cap for public demos |
| `DATABASE_URL` | Demo DB |
| `REDIS_URL` | Rate limits, counters |
| `CAPTCHA_SITE_KEY` / `CAPTCHA_SECRET` | Bot protection |
| `ML_SERVICE_URL` | Python ML service |
| `MAIL_*`, `FORM_RECIPIENT` | Form delivery |
| `CAL_*` | Booking integration |
| `OTEL_*` | Tracing |

Secrets never in Git; `.env.example` documents all keys.

## Security

- Strict security headers (CSP with nonces, HSTS, Referrer-Policy, Permissions-Policy)
- LLM API keys only server-side; no client-side calls to LLM providers
- Tool inputs validated with Zod; tools are least-privilege (demo DB user can only touch demo tables)
- Demo DB is separate from anything real; nightly reset
- Dependency scanning (Renovate, `pnpm audit`), secret scanning in CI
