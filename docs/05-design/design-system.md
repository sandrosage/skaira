# Design System

## Design direction

**Keywords:** competent, modern, clear, human, technical but not cold.

- Avoid AI clichés: no glowing robot heads, purple neon brains or blue "matrix" backgrounds.
- **Show real product UI** (demo screenshots, chat bubbles, dashboards) as the main visual language.
- Generous white space, strong typography, one brand colour plus one accent.
- Light mode first; dark mode optional (`TBD`).
- Brand: **SKAIRA**. The wordmark and the unfold animation are specified in [brand.md](../02-offering/brand.md). Once a logo exists, its colours override the proposals below.
- The visual language should cover the whole offer (websites, automation flows, AI chats, dashboards), not AI alone.

## Design tokens (proposal)

CSS custom properties, exposed through the Tailwind theme. Never hard-code values in components.

### Colour

**Brand palette (candidate A, decision pending vs. Midnight · Ivory · Neon Lime):** Kohle `#1C1C1C` · Pergament `#EDE6D8` · Signalrot `#B3261E` (see [brand](../02-offering/brand.md#colour-palette)).

| Token | Purpose | Value | Contrast |
|-------|---------|-------|----------|
| `--color-ink` | Primary: hero/footer ground, headings, body text | `#1C1C1C` Kohle | 13.7:1 on Pergament |
| `--color-paper` | Secondary: page ground, light sections | `#EDE6D8` Pergament | 13.7:1 as text on Kohle |
| `--color-accent` | CTAs, links, highlights, logo accent | `#B3261E` Signalrot | 6.5:1 with white text; 5.3:1 on Pergament |
| `--color-surface` | Cards on Pergament | `#F6F2EA` | Kohle 15.3:1, Signalrot 5.9:1 |
| `--color-white` | Forms, inputs, dense content | `#FFFFFF` | |
| `--color-text-muted` | Secondary text | `#5C564C` | 5.9:1 on Pergament, 7.3:1 on white |
| `--color-text-muted-dark` | Secondary text on Kohle | `#A8A196` | 6.7:1 on Kohle |
| `--color-border` | Lines, inputs | `#D6CDBB` | (decorative) |
| `--color-success` | Success states | `#2E6B3F` | 5.1:1 on Pergament |
| `--color-warning` | Warnings | `#8A5A00` | 4.8:1 on Pergament |
| `--color-danger` | Errors | `#8E1B14` (darker than the accent) | 7.3:1 on Pergament |

Rules:
- **Signalrot is never text on Kohle** (2.6:1). On dark grounds use it only for shapes, icons, the logo accent, or as a button with white text.
- **Red is the brand colour, so errors must not rely on colour alone.** Error states use the darker `--color-danger`, an icon and a clear text ("Bitte geben Sie …"), so CTAs and errors are never confused.
- Use the accent sparingly: one primary CTA per view, plus small highlights.
- Dark hero: text in Pergament or white on Kohle; CTA in Signalrot with white text.

All text/background pairs: WCAG AA contrast (4.5:1 body, 3:1 large text/UI).

### Typography

- Sans: self-hosted variable font (e.g. Inter, Geist, or Manrope); no Google Fonts CDN
- Mono: for code and tool-call panels (e.g. JetBrains Mono, Geist Mono)
- Scale (mobile → desktop): h1 34→56, h2 26→38, h3 20→24, body 17→18, small 14–15 px

### Layout

- Breakpoints: 640 / 768 / 1024 / 1280; content max width 1200 px
- 4 px spacing scale; section padding 64 px (mobile) / 112 px (desktop)
- Radius: 10 px cards, 16 px chat bubbles, full for pills

## Liquid glass (implemented)

Rule (from the ui-ux-pro-max style guide for Liquid Glass): **only for navigation and controls, never for content; content stays on its own, clear layer.** Currently: floating header, secondary buttons ("Leistungen ansehen"), mobile menu. Content panels (CTA card, showcase illustrations) are solid surfaces.

| Class / API | Use |
|-------------|-----|
| `.glass` | Dark glass over Kohle: light blur (10px) + saturation, specular top highlight, fine rim |
| `.glass-light` | Light glass over Pergament (dark text) |
| `.glass-dense` | Higher tint/blur where content behind would compete (mobile menu) |
| `useLiquidGlass()` / `GlassLink` | Chromium lensing: a displacement map sized to the element bends the backdrop only along the rim (bezel); the centre stays clear |

- **Fallbacks:** non-Chromium → frosted glass without lensing; no `backdrop-filter` or `prefers-reduced-transparency: reduce` → solid surfaces.
- **Header tone:** sections mark themselves `data-tone="dark"`; the header switches between dark and light glass.
- **No decorative infinite animation** (UX guideline): backgrounds are static; motion comes from the intro and from interaction.

## Intro animation (implemented)

**Current version: "lying S morph".** A lying S (rotated 90° clockwise) appears in the centre, turns upright and flies onto the S of the big SKAIRA wordmark in the hero; then K, A, I, R, A slide in and the hero text fades in. Implementation: `src/components/intro/Intro.tsx` (Web Animations API, measures the hero S so the landing is exact) + `globals.css` (`data-intro="play" | "land"`). Overlay over the already-rendered page, ≈2.5 s, on every page load, the page always starts at the top (`?intro` forces it even with reduced motion), skippable via a visible "Intro überspringen" button (first tab stop), any key or click, off with reduced motion. Alternative kept in mind: a wordmark with open A's (Λ).

## Hero + scroll story (current direction)

Implemented in `src/components/home/ScrollStory.tsx`. One pinned stage (≈380vh of scroll):

1. **Start:** SKAIRA big and bold (≈22vw), our offer in one sentence, two CTAs. No captions.
2. **Scroll ~5–35 %:** the letters fly out of the word into a vertical list (S, K, AI, R, A); offer and CTAs fade out (and become `inert`).
3. **~34–60 %:** each letter grows into its word: Sage, Krüger, AI, Realisierung, Automatisierung (clip reveal).
4. **~55–80 %:** each word turns into one service line: S → Beratung & Strategie, K → Cloud & Betrieb, AI → KI-Lösungen & Machine Learning, R → Websites & digitale Produkte, A → Automatisierung & Prozesse; then "Alle Leistungen im Detail". The rows are links; they are `inert` until visible. **This is the homepage's service overview** – there is no separate services list (it duplicated the story).

Positions are measured (FLIP-style) so letters land exactly on their list placeholders; only `transform`, `opacity` and `clip-path` are animated. **Reduced motion:** no pinning or morphing; hero on top, the list as a static section below.

## Red field – animated background (implemented)

`src/components/visual/RedField.tsx`: four large, soft colour clouds (Signalrot, deep red, coral, blush) drifting against each other (CSS keyframes, transforms only), a glow that follows the mouse (fine pointers only, eased), and a fine grain overlay. Used behind the hero/scroll story (theme-adaptive: red clouds on Pergament, glowing embers in dark mode) and behind the giant SKAIRA in the footer (always dark, masked so the link area stays calm). The story writes its progress to `--story-p`, which turns and lifts the field while the letters morph. Paused while off screen; static with reduced motion. Text over the field: description text `fg/75` (≥ 5.2:1 over the strongest red), large words `fg/65` (≥ 4.0:1, large-text rule 3:1). Note: an explicit user request overrides the earlier "no decorative infinite animation" rule; the field stays slow, compositor-only and pausable.

## Footer reveal (implemented)

The page content (`main.page-sheet`) lifts off like a sheet with rounded bottom corners and a shadow, uncovering the dark footer pinned beneath it (`.footer-reveal`, `position: sticky; bottom: 0`). Only on screens ≥ 1024 × 760 px, where the footer fits the viewport; elsewhere the footer follows normally. The section before the footer is light (CTA on `--bg-alt`), so the sheet edge is visible. At the bottom of the footer a giant SKAIRA (sized with container query units so it always fits) rises letter by letter while the footer is revealed (`FooterWordmark.tsx`, scroll-linked, static with reduced motion); hovering a letter shows its word.

## Dark / light mode (implemented)

Semantic tokens (`--bg`, `--bg-alt`, `--surface`, `--fg`, `--muted-fg`, `--line`, `--accent-fg`, `--inverse*`) switch with `html[data-theme]`. The boot script sets the theme before first paint: stored choice (`localStorage: skaira-theme`), otherwise the system setting. Toggle in the header (sun/moon, labelled). Tailwind `dark:` variant maps to `[data-theme="dark"]`.

| Token | Light | Dark | Notes |
|-------|-------|------|-------|
| `--bg` / `--fg` | `#EDE6D8` / `#1C1C1C` | `#1C1C1C` / `#EDE6D8` | 13.7:1 both |
| `--muted-fg` | `#5C564C` (5.9:1) | `#A8A196` (6.7:1) | |
| `--accent-fg` (red text) | `#B3261E` (5.3:1) | `#E8736A` (5.8:1) | buttons stay `#B3261E` + white (6.5:1) |
| `--inverse` (CTA, footer) | `#1C1C1C` | `#111111` | |

## Component inventory

| Group | Components |
|-------|-----------|
| Layout | `Header` (sticky, mega menu), `MobileNav`, `Footer`, `Section`, `Container` |
| Marketing | `Hero`, `ServiceCard`, `ShowcaseCard`, `PackageCard`, `ProcessSteps`, `ProblemSolutionGrid`, `FeatureList`, `FounderCard`, `LogoRow`, `FaqAccordion`, `CtaBand`, `Breadcrumbs` |
| Content | `Prose` (MDX), `CodeBlock`, `Callout`, `ArchitectureDiagram` (SVG + text alternative), `Figure` |
| Chat / AI | `ChatWidget`, `ChatLauncher`, `MessageList`, `MessageBubble`, `RichCard` (dish, ticket, summary), `QuickReplies`, `TypingIndicator`, `ToolCallPanel` ("behind the scenes"), `DemoBadge`, `AiDisclosure` |
| Dashboard (Hausverwaltung demo) | `StatTile`, `DataTable`, `Chart` (forecast, anomalies), `TicketCard`, `DocumentPreview` |
| Forms | `TextField`, `Textarea`, `Select`, `RadioGroup`, `Checkbox`, `FileUpload`, `FormError`, `FormSuccess` |
| Consent | `ConsentPlaceholder` (only if third-party embeds are used) |

## Demo theming

Each demo (`/demo/restaurant`, `/demo/hausverwaltung`) has its **own fictional brand theme** (different colours/fonts) to look like a real customer site, while the chat widget is themeable via tokens. This also demonstrates that the widget fits any brand.

## Deliverables

- [ ] Moodboard + logo direction (Phase 0)
- [ ] Tokens + base components in code (Phase 1)
- [ ] Mockups: Startseite, service page, case page, chat widget (desktop + mobile)
- [ ] Component preview route (dev only) or Storybook
