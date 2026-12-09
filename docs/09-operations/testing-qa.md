# Testing & QA

## Test levels

| Level | Tool | Scope | When |
|-------|------|-------|------|
| Static | TypeScript, ESLint, Prettier, Ruff (Python) | Types, style | pre-commit + CI |
| Unit | Vitest, pytest | Zod schemas, tool handlers (cart maths, slot logic), ML feature code | CI |
| Component | Vitest + Testing Library | Chat widget states, forms | CI |
| E2E | Playwright | Navigation, contact form, chat happy path with **mocked LLM** | CI on PR |
| Accessibility | @axe-core/playwright | All routes, chat open state | CI on PR |
| Performance | Lighthouse CI | Perf ≥ 90, A11y 100, SEO 100 (mobile) | CI on preview |
| **Agent evals** | Own eval runner (real LLM) | Scripted conversations, see [AI architecture](../06-tech/ai-architecture.md#evaluation) | Smoke on PR touching agents; full nightly |
| **Abuse tests** | Scripted | Prompt injection set, off-topic, long inputs, rate limits, budget cap | Before each release |
| ML tests | pytest | Data generator reproducible, model metrics vs. baseline | CI (ML service) |

## Mocking strategy

- E2E tests use a **recorded/mocked LLM adapter** (deterministic, free, fast).
- Only eval runs call the real model, with a per-run budget.

## Manual QA before launch

- [ ] Browsers: Chrome, Firefox, Safari, Edge; iOS Safari, Android Chrome
- [ ] Widths: 320, 375, 768, 1024, 1440
- [ ] Contact form → both emails arrive; spam protection works on mobile networks
- [ ] Booking flow end to end
- [ ] Each demo: happy path, edge cases from its spec, reset button, "Demo pausiert" state when budget is reached
- [ ] No third-party requests before consent (DevTools network tab)
- [ ] Spell-check, consistent "Sie", no `TBD`/lorem ipsum left (`grep -ri "tbd\|lorem" apps/`)
- [ ] Impressum/Datenschutz final, legally reviewed
- [ ] Keyboard + screen reader check of chat widget

## Definition of Done

- Acceptance criteria of the spec met
- Tests green, axe clean, evals above threshold (for agent changes)
- Responsive and keyboard accessible
- Docs updated
- Reviewed by the other partner on the preview deployment
