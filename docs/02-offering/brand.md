# Brand: SKAIRA

## Decision

| Item | Value |
|------|-------|
| Brand name | **SKAIRA** |
| Legal name | Sage-und-Krüger GbR (stays the legal entity; shown in Impressum, contracts, invoices) |
| How they appear together | "SKAIRA – eine Marke der Sage-und-Krüger GbR" (Impressum, footer) |
| Pronunciation | "Skai-ra" (like English *sky* + *ra*) |
| Spelling | Logo/wordmark: `SKAIRA` (caps). Running text: `TBD`, either "SKAIRA" or "Skaira"; pick one and use it everywhere |
| Primary domain | **skaira.de** |
| Secondary domains | **sage-krueger.de** (and recommended **sage-und-krueger.de**) → 301 redirect to `skaira.de` |
| Email | `@skaira.de` (e.g. `hallo@skaira.de`, `vorname@skaira.de`) |

Domain status checked at DENIC on 2026-12-09: `skaira.de`, `sage-krueger.de` and `sage-und-krueger.de` were **free**. Register them as soon as possible.

## Meaning (the unfold)

S · K · AI · R · A →

| Letter | Word | Stands for |
|--------|------|------------|
| **S** | Sage | Partner |
| **K** | Krüger | Partner |
| **AI** | Artificial Intelligence / KI | Our core strength |
| **R** | Realisierung | We build it: websites, digital products, AI solutions |
| **A** | Automatisierung | We make processes faster and leaner |

Tagline candidates (German site):
- "Digitale Lösungen. Mit KI, wo sie sich lohnt."
- "Wir digitalisieren, automatisieren und bauen – mit KI."
- "Von der Idee zur laufenden Lösung."

## Logo unfold animation (spec)

**Concept:** the wordmark `SKAIRA` splits into its parts, each part expands into its word, then everything collapses back into the wordmark, which settles into the header logo.

```
0.0 s   SKAIRA                         (wordmark centred / in hero)
0.3 s   S · K · AI · R · A             (letters separate)
0.6 s   Sage · Krüger · AI · Realisierung · Automatisierung   (words expand, staggered)
1.4 s   hold
1.8 s   collapse back to SKAIRA → moves into the header logo position
```

Rules:
- **Not a blocking preloader.** The page renders and is usable immediately; the animation plays as an overlay/intro on top of already-loaded content. It must not delay LCP (see [SEO performance targets](../08-seo/seo.md#performance-targets)).
- **Total ≤ 2 s**, skippable (click/tap/any key ends it).
- **First visit per session only** (`sessionStorage` flag).
- **`prefers-reduced-motion: reduce`** → no animation; show the static logo.
- **Accessibility:** animation is decorative (`aria-hidden="true"`); the logo link has the accessible name "SKAIRA – Startseite". The meaning is also available as text (e.g. in Über uns: "Was bedeutet SKAIRA?").
- **Implementation:** CSS transforms/opacity only (no layout shifts, no CLS); no heavy animation library; optional small motion library only if needed.
- **Reuse:** the same unfold plays on hover/focus of the header logo (shortened, no hold) and as an illustration on `/ueber-uns`.
- On mobile, use the stacked variant (words appear vertically) if the horizontal line does not fit at 320 px.

## Current logo (working)

Clean wordmark: **SKAIRA** set in the brand font (Schibsted Grotesk, extra bold), no symbol. Used in header, footer and as the giant hero wordmark. The symbol concepts below are parked for now.

## Logo concepts

Concepts live in [`brand/logos/`](../../brand/logos/): open `index.html` in a browser for the overview, or `preview.png` (latest round) for a quick look. Each concept has a horizontal logo and a symbol, light and dark. Regenerate with `python3 brand/logos/generate.py`.

**Round 3 – lying S & triangle A's** (S rotated 90° clockwise, A's as triangles; wordmark "∽KΔIRΔ"; built in palette A):

| # | Concept | Idea |
|---|---------|------|
| 17 | Welle | Thin lines, outlined triangles; wave in a circle |
| 18 | Massiv | Solid triangles, fine letters; wave stacked over triangle |
| 19 | Gipfel & Welle | Red peak above the wave; last A red |
| 20 | Kräftig | Bold strokes, lying S in red; app-tile icon |
| 21 | Zwei Dreiecke | Both A's as red solids; red triangle nested in a fine one |
| 22 | Segel | Red sail riding the wave (movement, journey) |
| 23 | Verschachtelt | Lying S inside the A (S + A in one mark); compact |
| 24 | Wellenrahmen | Red wave in a fine rounded frame; airy wordmark |

**Round 2 – elegant & professional** (custom-drawn monoline wordmark "SKΛIRΛ", font-independent):

| # | Concept | Idea |
|---|---------|------|
| 09 | Linie | Fine S in a circle; graphite only |
| 10 | Prisma | An A folded from two petrol facets |
| 11 | Rahmen | Corner marks framing an SK monogram; black + copper |
| 12 | Konstellation | Three connected points (process, network) |
| 13 | Zwei Hälften | Two offset half-discs: two partners, one whole |
| 14 | Klassik | Serif capitals with a fine rule (font still placeholder) |
| 15 | Schnittmenge | Two fine circles, overlap filled (integration) |
| 16 | Portal | A fine arch as a gateway, one warm dot |

**Round 1** (kept for comparison): 03 Flow-S, 04 Werkstatt-Code, 05 Zwei Partner, 06 Gipfel, 07 Bausteine. Dropped: 01 Entfaltung, 02 Horizont, 08 Siegel.

Status: exploration. Round 1 and concept 14 use system fonts as placeholders; the chosen concept gets a licensed font or refined custom letters, outlined as paths.

## Colour palette

**Two candidates** (final decision pending, together with the logo):

| Candidate | Dark | Light | Accent | Notes |
|-----------|------|-------|--------|-------|
| A: Kohle, Pergament & Signalrot | `#1C1C1C` | `#EDE6D8` | `#B3261E` | Editorial, warm, timeless. Accent works on light (5.3:1) but not as text on dark (2.6:1) |
| B: Midnight, Ivory & Neon Lime | `#08090B` | `#FAF8F3` | `#CDF22B` | Modern, tech-near, high-contrast. Accent works only on dark (15.5:1); on Ivory it is invisible (1.2:1), so on light grounds lime is used only as a highlighter background behind black text, buttons there are black |

Tokens in the [design system](../05-design/design-system.md#colour) currently use candidate A; switch if B is chosen. All logo concepts recoloured in both palettes: [`brand/combo/`](../../brand/combo/) (one folder per palette with `index.html` and `preview.png`; regenerate with `python3 brand/combo/generate.py`).

### Explorations (for reference)

Three brand colours: **Primär** (dominant: hero, logo, headings), **Sekundär** (calm ground for light sections and cards) and **Akzent** (complementary colour, only for buttons and highlights). Black/white text colours come on top.

Eight explorations in [`brand/palettes/`](../../brand/palettes/) (`index.html` or `preview.png`), each shown as a website hero with WCAG contrast values. Regenerate with `python3 brand/palettes/generate.py`.

Round 2 – professional (muted, dark primaries, restrained complementary accents). Round 1 (bright palettes) was rejected as too colourful.

| # | Palette | Primär · Sekundär · Akzent |
|---|---------|----------------------------|
| 01 | Mitternacht & Messing | `#14213D` · `#F1F3F6` · `#B08D57` |
| 02 | Schiefer & Rost | `#2F3E4E` · `#EDF0F3` · `#A9572F` |
| 03 | Tiefsee & Ziegel | `#0F3A40` · `#EEF2F2` · `#A8573D` |
| 04 | Racing Green & Bordeaux | `#1B3B32` · `#EFF1EE` · `#8C2F45` |
| 05 | Espresso & Stahlblau | `#2B2420` · `#F3F0EC` · `#3F7299` |
| 06 | Tinte & Aprikose | `#1A1F2B` · `#F4F1EC` · `#E3A27A` |
| 07 | Graphitviolett & Olivgold | `#2E2A3F` · `#F0EFF3` · `#A89B4A` |
| 08 | Marine & Lachs | `#1F3550` · `#EFF2F5` · `#D9785F` |

Decision pending: logo concept, now to be chosen in the brand palette.

## Before launch

- [ ] Register `skaira.de`, `sage-krueger.de`, `sage-und-krueger.de` (optional: `skaira.com`, `skaira.eu`, and the umlaut domain `sage-krüger.de`)
- [ ] Trademark search: DPMA, EUIPO (TMview), classes 42 (IT services/software) and 35 (business consulting), plus 9 if we sell software products; also search Handelsregister and the web for "Skaira"/similar names
- [ ] Decide whether to register SKAIRA as a word mark (DPMA, classes 35/42)
- [ ] Logo design (wordmark + icon/favicon, e.g. "SK" or a stylised "AI")
- [ ] Social handles: LinkedIn company page "SKAIRA", optionally GitHub org

## Alternatives considered

TAKT digital (`takt-digital.de`), DAKAPO digital, PAKTWERK, SKAIDO, SKALAI, LIFT AI. Most short German/English words (klar, klug, takt, lotse, kubik …) were already registered as `.de` domains.
