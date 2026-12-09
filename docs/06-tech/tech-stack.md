# Tech Stack

Proposed. Final choices go into the [decision log](decisions.md).

## Website

| Area | Choice (proposed) | Why |
|------|-------------------|-----|
| Framework | **Next.js** (latest stable, App Router, RSC) | Static marketing pages + streaming API routes for chat in one app; matches the agent skills in this repo |
| Language | **TypeScript** (strict) | |
| Styling | **Tailwind CSS** + CSS variables for tokens | |
| UI primitives | **shadcn/ui** (Radix) | Accessible dialog, accordion, tabs |
| Content | **MDX in Git** (Content Collections / Velite or similar) | Two technical founders; no CMS cost; content versioned with code |
| Forms | React Hook Form + **Zod** | Shared schema client/server |
| Icons | Lucide | |
| Analytics | **Plausible** or **Matomo** (cookieless, EU) | No consent banner needed for cookieless setup (verify) |
| Booking | Cal.com (`TBD`, ADR-006) | |
| Email | EU transactional provider or company SMTP | Form notifications |
| Package manager | pnpm; Node LTS | |

## AI / agents (showcases + website assistant)

| Area | Choice (proposed) | Why |
|------|-------------------|-----|
| LLM provider | See ADR-004. Default candidate: **Anthropic Claude** (`claude-opus-5-5`), design kept provider-agnostic behind an internal interface | Strong tool use; we also need to show clients other providers (Azure OpenAI, Mistral, open-weight) when they require them |
| Agent runtime | See ADR-005: Anthropic **Managed Agents** vs. **Messages API + tool runner in our own backend** | |
| Agent backend language | **TypeScript** (Next.js route handlers or a separate Node service) using the official Anthropic SDK (`@anthropic-ai/sdk`) | Same language as the frontend; shared Zod schemas for tools |
| Chat UI | Own `ChatWidget` component (streaming via SSE) | Full control over accessibility and rich cards |
| Retrieval (RAG) | Postgres + **pgvector** (or SQLite + embeddings for small demos) | Simple, cheap, self-hostable |
| Demo state | Postgres (cart, tickets, sessions) with automatic cleanup | |
| Rate limiting | Redis (Upstash or self-hosted) | Per-IP / per-session limits, cost counters |
| Bot protection | Friendly Captcha (EU) or Cloudflare Turnstile | |
| Evals | Own eval runner (TypeScript/Python) with scripted conversations + LLM-as-judge where needed; results in CI | |
| Observability | OpenTelemetry traces for agent calls (EU backend), token/cost metrics | |

## ML (Hausverwaltung showcase)

| Area | Choice (proposed) |
|------|-------------------|
| Language | **Python** (separate service) |
| Libraries | pandas/polars, scikit-learn, LightGBM, statsmodels or a forecasting library; PyTorch only if needed (vision) |
| Serving | **FastAPI** container; precomputed results for the demo where possible (cheap, fast) |
| Experiment tracking | MLflow (lightweight) |
| Synthetic data | Reproducible generator scripts (seeded) |

## Infrastructure & quality

| Area | Choice (proposed) |
|------|-------------------|
| Hosting | ADR-003 |
| IaC | Terraform for cloud resources |
| Containers | Docker for agent/ML services |
| CI/CD | GitHub Actions (lint, typecheck, unit, e2e, axe, Lighthouse, evals) |
| Testing | Vitest, Playwright + axe-core, pytest |
| Dependency updates | Renovate |
