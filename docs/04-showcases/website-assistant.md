# Showcase: Our Own Website Assistant

## Purpose

Dogfooding: an AI assistant on our own website (domain `TBD`) that answers questions about our services, packages, process and showcases, and books an Erstgespräch. It is itself a reference for the "KI-Assistent Starter" package.

## Capabilities

- Answers from our own website content (RAG over MDX pages, packages, cases, insights) with links to the source pages
- Qualifies leads lightly: company size, topic, timeline (optional, never pushy)
- Offers appointment booking (shows free slots via the calendar tool's API, or links to the booking page)
- Hands off to email/contact form for anything complex
- Does **not** give binding prices or legal advice; refers to packages page and Erstgespräch

## Tools

| Tool | Purpose |
|------|---------|
| `search_site` | Retrieve relevant chunks from site content (index rebuilt at build time) |
| `get_packages` | Structured package data (same source as `/pakete`) |
| `get_free_slots` / `create_booking_link` | Calendar integration |
| `create_contact_request` | Sends a summary to the partners (only after user confirmation and consent) |

## UX

- Launcher button "Fragen? KI-Assistent" (no auto-open, no pop-up)
- Disclosure in the first message; link to `/ki-transparenz`
- Suggested questions: "Was kostet ein KI-Prototyp?", "Wie läuft ein Projekt ab?", "Zeig mir eine Demo"
- Loads lazily on interaction (no impact on page performance)

## Evaluation

- 50 typical questions with expected answers/links; ≥ 90 % correct, 0 invented prices or services
- Injection and off-topic tests
- Monthly review of anonymised question topics → content gaps for new pages/articles

## Phase

6 (after launch), reuses the chat UI, agent module, guardrails and eval runner from the lunch order agent.
