# Forms & Integrations

## Contact form (`/kontakt`)

Fields: see [kontakt spec](../03-content/pages/kontakt.md).

Pipeline:

1. Client validation (Zod)
2. Server action / route handler
3. Spam checks: honeypot, minimum fill time, captcha token
4. Rate limit per IP
5. Server validation (same Zod schema)
6. Email to partners (subject: `[Anfrage] <Thema> – <Unternehmen>`; reply-to = sender)
7. Confirmation email to sender
8. Redirect to `/danke`
9. On failure: error message with direct email address; input kept

No database storage of form data in Phase 1; the inbox is the system of record. Optional later: CRM (e.g. HubSpot free, Pipedrive, or a self-hosted solution such as Twenty), `TBD`.

## Booking (Erstgespräch)

| Option | Notes |
|--------|-------|
| **Cal.com** | Open source, can be self-hosted (EU); API for the website assistant |
| Microsoft Bookings | If the company uses Microsoft 365 |
| Calendly | Popular; US provider → DPA + transfer mechanism |

Embedding: link out or embed after consent if third-party scripts/cookies are involved. Decision: ADR-006.

## Email

- Sender domain with SPF, DKIM, DMARC
- Transactional provider with EU processing or company SMTP
- Templates: plain text + simple HTML

## Analytics events (no personal data)

| Event | Trigger |
|-------|---------|
| `cta_click` | "Erstgespräch buchen" clicked (with location on page) |
| `form_submit` | Contact form success |
| `booking_complete` | Booking confirmed (via redirect/callback) |
| `demo_start` | First message in a demo |
| `demo_complete` | Demo goal reached (order submitted / ticket created) |
| `case_view` | Case page viewed |

## Future integrations

- CRM sync of leads
- Newsletter (double opt-in) for insights
- LinkedIn Insight Tag only if campaigns are run (requires consent)
