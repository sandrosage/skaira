# AI Architecture (Agents, Guardrails, Evals)

Applies to all chat agents: [lunch order agent](../04-showcases/lunch-order-agent.md), [Hausverwaltung agents](../04-showcases/hausverwaltung-plattform.md), [website assistant](../04-showcases/website-assistant.md).

## Design principles

1. **LLM for conversation, code for facts and state.** Prices, allergens, slots, tickets and carts come from tools backed by a database. The model never invents them.
2. **Explicit confirmation for side effects.** Actions like `submit_order` or `create_ticket` require a confirmation token from a UI button, checked server-side.
3. **Simplest tier that works.** A single LLM call or a fixed workflow is used where possible (e.g. invoice extraction, damage classification); a free-running agent only where the conversation needs it.
4. **Provider-agnostic core.** Agents are defined as *system prompt + tool schemas + policies*; a thin adapter talks to the provider. This lets us demo the same agent on other providers for clients who require them.
5. **Measured, not assumed.** Every agent has an eval set; no prompt/model change ships without an eval run.

## Request flow (chat)

```
UI (ChatWidget) ──SSE──▶ /api/chat/[agent]
   1. Bot check (captcha token on first message)
   2. Rate limit (IP + session) and budget check (daily € cap)
   3. Input checks: length, language, simple injection heuristics, PII hint
   4. Load session state (cart/ticket) from DB
   5. Agent loop: model ↔ tools (validated with Zod, least-privilege)
   6. Stream text + structured events (cart_updated, card, tool_call) to the UI
   7. Record metrics: tokens, cost, latency, tool calls, outcome (no full transcript by default)
```

## LLM provider & model (ADR-004)

Default candidate: **Anthropic Claude, model `claude-opus-5-5`**, via the official TypeScript SDK.

Implementation notes for the Claude API (verify against current docs when implementing):

- **Streaming** for all chat responses.
- **Adaptive thinking** with the `effort` setting tuned per agent (`output_config.effort`). Chat turns usually work well at `low`; measure with the eval set before changing. Note: on `claude-opus-5-5` thinking cannot be disabled and the default effort is `medium`, so set it explicitly.
- **Prompt caching:** keep system prompt and tool list stable and first; put session-specific data after the cache breakpoint. Verify via `usage.cache_read_input_tokens`.
- **Tools** with `strict: true` schemas. Forced `tool_choice` (`any`/`tool`) is **not** supported on this model; use `auto` and instruct via the prompt.
- **Refusals:** check `stop_reason` (`refusal`) before reading content; consider the server-side fallback option.
- **Data residency:** decide between the Anthropic API directly and Claude via a cloud platform (Amazon Bedrock, Google Vertex AI, Microsoft Foundry) in an EU region; check current regional availability and the API's inference geography options. This matters for the German KMU audience and must match the Datenschutzerklärung.
- **Model choice is a cost/quality decision for the partners:** cheaper models (e.g. `claude-sonnet-5-5`, `claude-haiku-5-5`) may be good enough for simple demo chats. Decide based on eval results and the cost per completed task, not up front.

Alternatives to show clients when needed: Azure OpenAI (EU regions), Mistral (EU provider), open-weight models self-hosted (e.g. via vLLM) for strict data requirements.

## Agent runtime (ADR-005)

| Option | Description | Pros | Cons |
|--------|-------------|------|------|
| **Anthropic Managed Agents** (beta) | Anthropic hosts the agent loop and a per-session sandbox; agents are versioned configs; our tools are exposed as custom tools/MCP | Least code we own, versioned agent configs, built-in session handling | Beta; bills session runtime on top of tokens; keeps session history until deleted (must fit our privacy promise and deletion process); a per-session container is more than a menu chat needs |
| **Messages API + tool loop in our backend** (SDK tool runner or manual loop) | We run the loop in our Next.js/Node backend | Full control over state, logging, retention and latency; provider adapter easier; manual loop allows confirmation gates | We own the loop code, retries, context handling |

**Proposal:** prototype both with the lunch order agent in Phase 3 and decide on measured latency, cost and data-retention fit. Expectation: our own loop on the Messages API suits the short, tightly controlled customer-facing chats; Managed Agents becomes interesting for longer-running back-office agents in client projects (e.g. document processing).

## Guardrails

| Layer | Measure |
|-------|---------|
| Access | Captcha before first message; per-IP and per-session rate limits; max message length; max turns per session |
| Cost | Token counting per request; daily and monthly € caps with automatic "Demo pausiert" state; alerting at 50/80/100 % |
| Scope | System prompt defines scope; off-topic refusals tested in evals |
| Prompt injection | Tool outputs and documents treated as data; tools are least-privilege and validate inputs; no tool can reach real systems; no secret in the prompt |
| Side effects | Confirmation token for `submit_order`/`create_ticket`; demo-only DB |
| Safety-critical facts | Allergens, emergency instructions: from data/deterministic rules, not model knowledge; emergency detection has a rule-based layer |
| Privacy | PII hint in UI; transcripts not stored by default; if stored for debugging: opt-in, anonymised, short retention |
| Transparency | AI disclosure in the chat header and first message; link to `/ki-transparenz` |

## Evaluation

- **Datasets** per agent in `packages/evals/<agent>/`: scripted multi-turn conversations with expected tool calls and final state (e.g. expected order JSON).
- **Graders:** deterministic checks first (final cart equals expected, no price without tool call, confirmation respected); LLM-as-judge only for tone/helpfulness, with a rubric.
- **Simulated users:** an LLM plays the customer from a scenario card, so multi-turn flows can be tested at scale.
- **CI:** small smoke eval on every PR touching `packages/agents`; full eval nightly and before release. Report pass rates, cost and latency per run.
- **Regression gate:** merge blocked if the task success rate drops below threshold.

## Observability

- Per request: agent, model, tokens in/out, cache hits, latency (TTFT, total), tool calls, outcome, cost
- Traces via OpenTelemetry to an EU-hosted backend (`TBD`)
- Weekly dashboard: sessions, completion rate, cost per completed task, refusal/off-topic rate
- No personal data in logs

## Reuse for client projects

`packages/agents`, `packages/chat-ui` and `packages/evals` are designed as our internal toolkit. Client projects such as the "KI-Assistent Starter" package reuse them, which keeps delivery fast and is part of our pitch.
