# Decision Log (ADRs)

Status: `proposed` → `accepted` / `rejected` / `superseded`.

## Template

```
### ADR-XXX: Title
- Status / Date
- Context
- Options (pros/cons)
- Decision
- Consequences
```

---

### ADR-001: Framework & repository layout
- **Status:** proposed
- **Options:** Next.js (SSG + streaming API routes, big ecosystem) · Astro (excellent for content, less suited to chat backends) · separate frontend + backend
- **Layout:** monorepo (`apps/web`, `packages/agents|chat-ui|evals`, `services/ml`) vs. single Next.js app first
- **Proposal:** Next.js + TypeScript; start as a single app with clear folders and split into packages when the second showcase starts.

### ADR-002: Content management
- **Status:** proposed
- **Options:** MDX in Git · headless CMS (Payload, Storyblok, Sanity)
- **Proposal:** MDX in Git. Both partners are technical; content is versioned and reviewed like code; no extra service. Revisit if non-technical editors join.

### ADR-003: Hosting
- **Status:** proposed
- **Options:**
  - **Vercel** (best Next.js DX, previews; US company with EU regions and DPA) + managed Postgres/Redis
  - **EU cloud** (Hetzner, IONOS, Scaleway, or Azure/AWS/GCP EU region) with Docker; full data residency; shows our cloud/MLOps skills
  - Hybrid: static site on Vercel/Netlify, agent + ML services in EU cloud
- **Proposal:** decide with ADR-004. Leaning: hybrid or EU cloud, because it doubles as a reference for our Cloud & Betrieb service.

### ADR-004: LLM provider & region
- **Status:** proposed
- **Options:** Anthropic API · Claude via Bedrock/Vertex/Foundry in an EU region · Azure OpenAI (EU) · Mistral (EU) · self-hosted open-weight model
- **Criteria:** tool-use quality (eval), latency, cost per completed task, data residency and DPA, retention terms
- **Proposal:** Claude (`claude-opus-5-5`) as default, behind a provider adapter; choose endpoint/region after checking EU options; run the lunch eval on 1–2 alternatives for comparison (also good content for an insight article).

### ADR-005: Agent runtime
- **Status:** proposed
- **Options:** Anthropic Managed Agents (hosted loop + sandbox, beta) · Messages API with our own tool loop
- **Proposal:** prototype both in Phase 3; decide on latency, cost and data-retention fit. See [AI architecture](ai-architecture.md#agent-runtime-adr-005).

### ADR-006: Booking tool
- **Status:** proposed
- **Options:** Cal.com (self-hosted or cloud) · Microsoft Bookings · Calendly
- **Proposal:** Cal.com (API for the assistant, EU self-hosting possible).

### ADR-007: Analytics
- **Status:** proposed
- **Options:** Plausible · Matomo (cookieless) · none · Google Analytics (rejected: consent banner, GDPR concerns)
- **Proposal:** Plausible.

### ADR-008: Bot protection for demos
- **Status:** proposed
- **Options:** Friendly Captcha (EU) · Cloudflare Turnstile · none (rejected: cost abuse risk)
- **Proposal:** Friendly Captcha, plus rate limits and budget caps.
