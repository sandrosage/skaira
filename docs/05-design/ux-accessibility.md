# UX & Accessibility

## Target standard

**WCAG 2.2 Level AA** for the whole site, including the chat widgets. We sell digital quality; the site must show it.

> BFSG (Barrierefreiheitsstärkungsgesetz): likely not mandatory for a B2B service website or for micro-enterprises, but check (see [legal](../07-legal/legal-compliance.md#accessibility-bfsg)). Build to WCAG 2.2 AA regardless.

## UX principles

1. **One primary action per page:** usually "Erstgespräch buchen"
2. **Show, don't tell:** demos reachable from home, services and cases within one click
3. **Respect attention:** no pop-ups, no auto-opening chat, no autoplay video with sound
4. **Explain AI honestly:** disclosure, limits, behind-the-scenes view
5. **Fast on mobile:** chat and demos load on interaction

## General checklist

- [ ] One `h1` per page; logical heading order; landmarks; skip link; `lang="de"`
- [ ] Full keyboard support; visible focus; no keyboard traps
- [ ] Target size ≥ 24×24 px (44×44 for main touch targets)
- [ ] Contrast AA; text resizable to 200 %; reflow at 320 px
- [ ] `prefers-reduced-motion` respected (animations, typing effects)
- [ ] Meaningful alt texts; diagrams have a text alternative
- [ ] Forms: visible labels, `autocomplete`, errors linked with `aria-describedby`, error summary

## Chat widget accessibility (specific)

- [ ] Launcher is a `<button>` with accessible name ("KI-Assistent öffnen")
- [ ] Chat panel is a dialog (`role="dialog"`, `aria-modal` on mobile full-screen) with focus moved into the input on open and returned to the launcher on close; `Esc` closes
- [ ] Message list `role="log"` + `aria-live="polite"`; streamed tokens are **not** announced token by token. Announce the completed message.
- [ ] Rich cards and quick replies are real buttons, reachable by keyboard, with clear labels ("Pizza Margherita, 9,50 €, in den Warenkorb")
- [ ] Input has a label; send with Enter, newline with Shift+Enter; send button labelled
- [ ] Status messages ("Agent tippt…", errors, rate limit reached) announced via a status region
- [ ] Works at 200 % zoom and on 320 px width
- [ ] Every action possible in chat (e.g. add to cart) is also possible via visible buttons

## Testing

- Automated: axe-core in Playwright on every route, including the open chat state
- Manual: keyboard walkthrough; NVDA + Firefox and VoiceOver + iOS Safari for the chat widget
