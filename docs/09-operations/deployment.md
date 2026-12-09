# Deployment, Hosting & Maintenance

Hosting decision: [ADR-003](../06-tech/decisions.md#adr-003-hosting).

## Environments

| Env | URL | Purpose | Notes |
|-----|-----|---------|-------|
| Local | `localhost:3000` | Development | Docker compose for Postgres, Redis, ML service |
| Preview | per PR | Review | Password-protected; demos use mocked LLM or a small budget |
| Staging | `staging.skaira.de` | Final QA | `noindex`, password |
| Production | `skaira.de` (or `www.skaira.de`, decide canonical) | Live | |

## Git & CI/CD

- `main` protected; PR + review by the other partner; conventional commits
- Pipeline: install → lint/typecheck → unit → build → deploy preview → e2e + axe + Lighthouse → (agent smoke eval if agents changed) → merge → deploy production → smoke test
- Infrastructure changes via Terraform with plan output in the PR

## Domain & email

- [ ] Register on the GbR: **`skaira.de`** (primary), **`sage-krueger.de`**, **`sage-und-krueger.de`** (all free at DENIC on 2026-12-09); optional `skaira.com`, `skaira.eu`, `sage-krüger.de`
- [ ] Redirects: `sage-krueger.de` and `sage-und-krueger.de` (incl. `www.`) → 301 to `https://skaira.de`, keeping the path
- [ ] HTTPS, HSTS, apex ↔ www redirect (one canonical host)
- [ ] Email on `@skaira.de`; old-name domain can receive mail as alias if wanted
- [ ] SPF, DKIM, DMARC for `skaira.de` (and a "null" SPF/DMARC reject on redirect-only domains that never send mail)

## Monitoring

- Uptime checks (home, `/api/chat/health`, contact endpoint)
- Error tracking (EU region)
- **LLM cost dashboard** and alerts (50/80/100 % of daily/monthly budget)
- Weekly synthetic demo run (one scripted order) with alert on failure

## Data retention & cleanup

- Demo DB: nightly reset to seed state; session data deleted after 24 h
- Rate-limit data: short TTL (minutes–hours)
- Logs: no personal data; retention 30 days (`TBD`)

## Maintenance plan

| Task | Frequency | Owner |
|------|-----------|-------|
| Dependency updates (Renovate) | weekly | `TBD` |
| Security patches | immediately | `TBD` |
| Full agent eval + cost review | monthly and on model updates | `TBD` |
| Model/provider updates (new model versions, deprecations) | when announced; re-run evals | `TBD` |
| Content: new insight, update cases | monthly | both |
| Legal pages review | on every new service/processor + yearly | both |
| Accessibility/performance audit | quarterly | `TBD` |
