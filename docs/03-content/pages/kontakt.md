# Kontakt & Erstgespräch (`/kontakt`)

## Purpose

Main conversion page. Two ways in: **book a slot directly** or **send a request**.

## Sections

1. **Intro:** "Sprechen wir über Ihr Vorhaben" + promise (e.g. response within 1 business day)
2. **Erstgespräch buchen** (`#termin`): calendar booking (30 min video call)
   - Tool: `TBD` (Cal.com, self-hostable/EU option, Microsoft Bookings, Calendly), see [forms & integrations](../../06-tech/forms-integrations.md)
   - Embed only after consent if the tool sets cookies or loads third-party scripts; otherwise link out
3. **Anfrageformular:**

| Field | Type | Required |
|-------|------|----------|
| Name | text | yes |
| Unternehmen | text | yes |
| E-Mail | email | yes |
| Telefon | tel | no |
| Thema | select: Website / digitales Produkt, Automatisierung & Prozesse, KI-Lösung, Machine Learning, Cloud & Betrieb, Beratung, Paket: …, Sonstiges | yes (pre-filled via `?thema=` / `?paket=`) |
| Unternehmensgröße | select: 1–9, 10–49, 50–249, 250+ | no |
| Ihr Anliegen | textarea | yes |
| Budgetrahmen | select: < 5k, 5–20k, 20–50k, > 50k, unklar | no |
| Datenschutzhinweis | info text + link (see [legal](../../07-legal/legal-compliance.md#forms)) | – |

4. **Direct contact:** email, phone, LinkedIn of both partners, location / "remote in ganz Deutschland"

## Behaviour

- Submission → email to partners (+ optional CRM later) and confirmation email to sender
- Redirect to `/danke`
- Spam protection, rate limiting

## Acceptance criteria

- [ ] Pre-fill from query parameters works
- [ ] No third-party requests before consent
- [ ] Form accessible (labels, error messages, keyboard)
