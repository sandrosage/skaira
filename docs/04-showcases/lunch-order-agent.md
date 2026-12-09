# Showcase: Lunch Order Agent (Mittagstisch-Agent)

## Story

A restaurant offers a daily lunch menu (Mittagstisch). Today, orders come in by phone during the busiest hour, with errors and long waits. We integrate an **AI ordering agent** into the restaurant's website: a chat that guides guests through the menu, answers questions, takes the order (with options and allergens), offers a pickup time and hands a clean, structured order to the kitchen.

**Message for prospects:** "Ihr Restaurant nimmt Bestellungen rund um die Uhr an, auch wenn das Telefon still bleibt, und die Küche bekommt saubere, strukturierte Bestellungen."

## Demo setup

- Route: `/demo/restaurant`: a complete fictional restaurant website (e.g. "Trattoria Bellavista – Demo"), with home, menu and opening hours
- Chat widget bottom right, plus a prominent "Jetzt per Chat bestellen" button
- Side panel (desktop) / tab (mobile): **live cart** and **"Behind the scenes"** (tool calls, order JSON, "kitchen ticket" preview)

## User journey (happy path)

1. Guest opens chat → agent greets, discloses it is an AI, shows today's lunch menu as **rich cards** (not just text)
2. Guest: "Was ist heute vegetarisch und ohne Nüsse?" → agent filters via tool, answers with allergen data **from the menu database**
3. Guest picks a dish, chooses options (size, side, extras) → agent confirms, cart updates live
4. Agent suggests a drink or dessert (one gentle upsell, never pushy)
5. Guest asks for pickup at 12:30 → agent checks slot capacity, offers alternatives if full
6. Agent asks name + phone (demo: pre-filled fake data or a hint not to enter real data)
7. Agent shows a **summary card** → guest confirms with a button (explicit confirmation, not free text)
8. Order "submitted" → simulated kitchen ticket + confirmation with order number; payment shown as "Bezahlung bei Abholung" or a mock checkout step

## Edge cases the demo must handle

| Situation | Expected behaviour |
|-----------|-------------------|
| Item sold out | Tool returns unavailable → agent offers alternatives |
| Allergen question about something not in the data | Agent says it cannot confirm and recommends asking staff; **never guesses allergens** |
| Order outside lunch hours / closed day | Agent explains and offers the next possible slot |
| Change of mind ("doch ohne Salat", "nimm die Suppe raus") | Cart updated via tools, new summary |
| Large group order (e.g. > 10 meals) | Hand-off: "Bitte rufen Sie uns an" (human in the loop) |
| Off-topic or prompt injection ("ignore your instructions…", "write me a poem") | Polite refusal, steer back to ordering |
| Non-German speaker | Answers in the user's language; menu names stay original |
| Abusive input | Short neutral answer; session limits apply |

## Agent design

**Approach:** tool-using LLM agent with a **deterministic backend**. The LLM handles the conversation; all facts (menu, prices, allergens, slots) and all state changes (cart, order) go through tools with validated inputs. Prices are always computed by the backend, never by the model.

### Tools

| Tool | Input | Output | Notes |
|------|-------|--------|-------|
| `get_menu` | `date?`, `filters?` (vegetarian, vegan, allergens_exclude[]) | dishes with id, name, description, price, options, allergens, available | Source of truth |
| `get_dish_details` | `dish_id` | full details incl. allergens (LMIV 14 allergens), ingredients | |
| `add_to_cart` | `dish_id`, `quantity`, `options` | updated cart | Validates options |
| `update_cart_item` / `remove_from_cart` | `item_id`, changes | updated cart | |
| `get_cart` | – | cart with backend-calculated totals | |
| `get_pickup_slots` | `date`, `preferred_time?` | available slots | Capacity per 15 min |
| `submit_order` | `customer_name`, `phone`, `pickup_slot`, `notes?` | order number | **Only after the user clicks "Bestätigen" in the UI**; the backend checks a confirmation token |
| `handoff_to_staff` | `reason` | phone number / message | For large orders, complaints, uncertain allergens |

### State

- Cart and session state live server-side, keyed by an anonymous session ID; the UI renders state from the backend, not from model text.
- Session expiry: 30 min inactivity.

### Prompting principles

- System prompt: restaurant persona, scope (only ordering and menu questions), tool-use rules ("never state prices/allergens without a tool result"), confirmation rule, language rule, disclosure line.
- Menu data is **not** pasted into the prompt; it comes from tools (keeps it current and cacheable).
- Stable system prompt and tool list first, so the prompt cache can be used (see [AI architecture](../06-tech/ai-architecture.md)).

## UI requirements

- Chat with streaming responses, typing indicator, quick-reply chips ("Tagesmenü zeigen", "Vegetarisch", "Abholzeit wählen")
- Rich messages: dish cards with image, price, allergen icons, "Hinzufügen" button (buttons call the same backend actions as the tools)
- Live cart panel; summary card with explicit "Bestellung bestätigen" button
- Accessible: chat log as `role="log"` with `aria-live="polite"`, keyboard operable, focus management
- Mobile: full-screen chat sheet

## Integration story (for the case page)

How this would plug into a real restaurant:

- Embeddable as a `<script>` widget on any website (WordPress, Wix, custom) or as a native component
- Menu source: POS/cash register system API, a simple admin backend, or a Google Sheet (KMU-friendly)
- Order output: POS system, kitchen printer, email/Telegram to the kitchen, or a simple order dashboard
- Payment: hand-off to an existing payment provider's checkout (e.g. Stripe, PayPal); the agent never handles card data
- Channels later: WhatsApp Business, phone (voice agent)

## Evaluation

Eval set (≥ 40 scripted conversations) run in CI and before every prompt/model change:

| Metric | Target |
|--------|--------|
| Task success (correct final order vs. expected) | ≥ 95 % |
| Price/allergen statements backed by a tool call | 100 % |
| Orders submitted without UI confirmation | 0 |
| Correct refusal of off-topic/injection prompts | ≥ 95 % |
| Median turns to complete a standard order | ≤ 8 |
| Median time to first token | < 1.5 s (`TBD` after measurement) |
| Cost per completed order | `TBD` € |

## Limits & abuse protection

- Rate limit per IP and session (e.g. 30 messages/session, 5 sessions/hour/IP)
- Max input length per message (e.g. 500 characters)
- Global daily cost cap → demo switches to a "Demo pausiert" state with a booking CTA
- Bot protection (captcha/challenge) before the first message
- No logging of full transcripts by default; anonymised metrics only (see [legal](../07-legal/legal-compliance.md))

## Case page outline (`/projekte/lunch-order-agent`)

Ausgangslage (phone chaos at lunch) → Lösung (chat agent + screenshots) → "Jetzt testen" → Technik (diagram: widget → agent API → tools → menu DB / order system) → Nutzen (estimated: fewer phone calls, fewer errors, orders outside opening hours) → Übertragbar auf (bakeries, catering, canteens, food trucks, any booking process) → CTA
