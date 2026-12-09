# SKAIRA website

Website of SKAIRA (Sage-und-Krüger GbR): websites, automation and AI for small and mid-sized companies.
Planning documentation lives in [docs/](docs/README.md); brand explorations (logos, palettes) in [brand/](brand/).

## Stack

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · fonts self-hosted via `next/font`.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # production build (also type-checks)
```

## Where things are

| Path | What |
|------|------|
| `src/app/` | Routes, root layout (boot script for intro + glass refraction), `globals.css` (design tokens, liquid glass, intro animation) |
| `src/components/brand/Logo.tsx` | Clean SKAIRA wordmark (text, brand font) |
| `src/components/intro/Intro.tsx` | Intro animation: a lying S turns upright and lands on the S of the hero wordmark |
| `src/components/glass/useLiquidGlass.tsx`, `GlassLink.tsx` | Liquid glass lensing (Chromium): per-element displacement map; use only for navigation and controls |
| `src/components/layout/` | Header (floating liquid-glass navigation), Footer |
| `src/components/home/ScrollStory.tsx` | Hero + scroll story: SKAIRA unfolds into its meaning; one service per letter (the service overview) |
| `src/components/visual/RedField.tsx` | Animated red background (drifting clouds, pointer glow, grain), used in hero/story and footer |
| `src/components/layout/FooterWordmark.tsx` | Giant SKAIRA rising in the footer during the page-sheet reveal |
| `src/components/layout/ThemeToggle.tsx` | Dark/light switch (stored in localStorage, default = system) |
| `src/components/home/` | Other homepage sections |
| `src/content/site.ts` | Central content: company data, navigation, services, process |

## Notes

- Intro: plays on every page load (the page always starts at the top), skippable (button, any key, click), never with `prefers-reduced-motion` unless `?intro` is in the URL.
- Buttons: the primary CTA is `CtaLink` (`src/components/ui/CtaLink.tsx`, with arrow); secondary actions use `GlassLink`.
- Liquid glass: only for navigation and controls (header, secondary buttons, mobile menu), never on content. Frosted glass everywhere; Chromium adds rim lensing. `prefers-reduced-transparency` switches to solid surfaces.
- Subpages linked from the navigation are not built yet (404).
