#!/usr/bin/env python3
"""Recolour all SKAIRA logo concepts into the chosen brand palette.

Reads   brand/logos/concept-*/{horizontal,icon}-light.svg
Writes  brand/combo/<concept>/{horizontal,icon}-{light,dark}.svg + index.html

Colour mapping (by luminance/saturation of the original colours):
  dark tones   -> KOHLE      (light version)  / PERGAMENT (dark version)
  white        -> PERGAMENT  (light version)  / KOHLE     (dark version)
  light tints  -> PERGAMENT  (light version)  / KOHLE     (dark version)
  colourful    -> SIGNALROT  (both)
Run:  python3 brand/combo/generate.py   (after brand/logos/generate.py)
"""
import colorsys
import html
import re
from pathlib import Path

# slug: (title, dark, light, accent, accent on light backgrounds, note)
PALETTES = {
    "kohle-pergament-signalrot": ("Kohle, Pergament & Signalrot", "#1C1C1C", "#EDE6D8", "#B3261E", "#B3261E",
        "Signalrot auf Kohle hat nur 2,6 : 1 Kontrast. Rot auf dunklem Grund daher nur für Flächen und Symbole, nie für Text."),
    "midnight-ivory-lime": ("Midnight, Ivory & Neon Lime", "#08090B", "#FAF8F3", "#CDF22B", "#08090B",
        "Neon Lime auf Ivory hat nur 1,2 : 1 Kontrast und ist praktisch unsichtbar. Auf hellem Grund wird das Logo daher einfarbig schwarz; Lime erscheint nur auf Midnight (15,5 : 1)."),
}
ROOT = Path(__file__).resolve().parent
LOGOS = ROOT.parent / "logos"
SANS = "Inter, 'Helvetica Neue', Helvetica, Arial, 'DejaVu Sans', sans-serif"


def lum(h):
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4  # noqa: E731
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def classify(h):
    h = h.upper()
    if h == "#FFFFFF":
        return "white"
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))
    sat = colorsys.rgb_to_hsv(r, g, b)[1]
    L = lum(h)
    if L < 0.1:
        return "dark"
    if L > 0.6 and sat < 0.35:
        return "tint"
    return "accent"


def recolour(svg, mode, pal):
    _, dark, light, accent, accent_light, _ = pal
    m = {
        "light": {"dark": dark, "white": light, "tint": light, "accent": accent_light},
        "dark": {"dark": light, "white": dark, "tint": dark, "accent": accent},
    }[mode]
    return re.sub(r"#[0-9A-Fa-f]{6}\b", lambda x: m[classify(x.group(0))], svg)


def build(slug, pal, concepts):
    title, dark, light, accent, accent_light, note = pal
    base = ROOT / slug
    base.mkdir(exist_ok=True)
    cards = []
    for d in concepts:
        out = base / d.name
        out.mkdir(exist_ok=True)
        for kind in ("horizontal", "icon"):
            src = (d / f"{kind}-light.svg").read_text()
            for mode in ("light", "dark"):
                (out / f"{kind}-{mode}.svg").write_text(recolour(src, mode, pal))
        num, name = d.name.split("-")[1], " ".join(d.name.split("-")[2:]).title()
        f = d.name
        cards.append(f"""<article class="card">
  <h2><span>{num}</span> {html.escape(name)}</h2>
  <div class="row">
    <div class="tile lightbg"><img src="{f}/horizontal-light.svg" alt="Konzept {num} auf hellem Grund"></div>
    <div class="tile darkbg"><img src="{f}/horizontal-dark.svg" alt="Konzept {num} auf dunklem Grund"></div>
  </div>
  <div class="sizes">
    <img src="{f}/icon-light.svg" width="64" height="64" alt="">
    <img src="{f}/icon-light.svg" width="32" height="32" alt="">
    <img src="{f}/icon-light.svg" width="16" height="16" alt="">
    <span class="darkbox"><img src="{f}/icon-dark.svg" width="64" height="64" alt=""><img src="{f}/icon-dark.svg" width="32" height="32" alt=""><img src="{f}/icon-dark.svg" width="16" height="16" alt=""></span>
  </div>
</article>""")
    page = f"""<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SKAIRA – {html.escape(title)}</title>
<style>
:root{{--dark:{dark};--light:{light};--accent:{accent}}}
*{{box-sizing:border-box;min-width:0}}
body{{margin:0;font-family:{SANS};background:var(--light);color:var(--dark)}}
.hero{{background:var(--dark);color:var(--light);padding:clamp(28px,5vw,64px) max(5vw,16px)}}
.hero h1{{font-size:clamp(28px,4vw,46px);line-height:1.08;margin:0 0 12px}}
.hero p{{max-width:68ch;line-height:1.55;margin:0;opacity:.85}}
.btn{{display:inline-block;margin-top:22px;background:var(--accent);color:{'#FFFFFF' if accent == '#B3261E' else dark};padding:12px 18px;border-radius:8px;font-weight:700;text-decoration:none}}
.sw{{display:flex;gap:18px;flex-wrap:wrap;margin-top:24px}}
.sw div{{display:flex;align-items:center;gap:10px;font-size:14px}}
.sw i{{width:36px;height:36px;border-radius:8px;border:1px solid rgba(128,128,128,.4)}}
.wrap{{max-width:1240px;margin:0 auto;padding:40px max(5vw,16px) 80px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,520px),1fr));gap:20px}}
.card{{background:color-mix(in srgb,var(--light) 92%,var(--dark));border-radius:12px;padding:18px}}
.card h2{{font-size:19px;margin:0 0 12px}} .card h2 span{{opacity:.55;font-weight:500;margin-right:6px}}
.row{{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}}
.tile{{border-radius:8px;padding:18px 14px;display:flex;align-items:center;justify-content:center;min-height:100px}}
.tile img{{width:100%;max-width:230px;height:auto}}
.lightbg{{background:var(--light)}} .darkbg{{background:var(--dark)}}
.sizes{{display:flex;align-items:flex-end;gap:14px;margin-top:14px;flex-wrap:wrap}}
.darkbox{{display:inline-flex;gap:10px;align-items:flex-end;background:var(--dark);padding:8px;border-radius:8px}}
.note{{margin:0 0 28px;line-height:1.55;max-width:75ch}}
a.back{{color:inherit}}
</style></head><body>
<header class="hero">
  <h1>{html.escape(title)}</h1>
  <p>Alle Logo-Konzepte automatisch umgefärbt: dunkle Töne werden {dark}, helle {light}, farbige Töne {accent}. Jeweils auf hellem und dunklem Grund und als Symbol in 64 / 32 / 16 px.</p>
  <a class="btn" href="../index.html">Erstgespräch buchen</a>
  <div class="sw"><div><i style="background:{dark}"></i>{dark}</div><div><i style="background:{light}"></i>{light}</div><div><i style="background:{accent}"></i>{accent}</div></div>
</header>
<main class="wrap">
  <p class="note">{html.escape(note)} <a class="back" href="../index.html">Alle Paletten</a></p>
  <div class="grid">{''.join(cards)}</div>
</main></body></html>
"""
    (base / "index.html").write_text(page)


def main():
    concepts = sorted(d for d in LOGOS.glob("concept-*") if d.is_dir())
    concepts.sort(key=lambda d: (int(d.name.split("-")[1]) < 9, d.name))  # round 2 first
    links = []
    for slug, pal in PALETTES.items():
        build(slug, pal, concepts)
        links.append(f'<li><a href="{slug}/index.html">{html.escape(pal[0])}</a> '
                     f'<span style="display:inline-flex;gap:4px;vertical-align:middle">'
                     + "".join(f'<i style="width:18px;height:18px;border-radius:4px;display:inline-block;border:1px solid #999;background:{c}"></i>' for c in pal[1:4])
                     + "</span></li>")
    (ROOT / "index.html").write_text(f"""<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SKAIRA – Logos in Markenfarben</title>
<style>body{{font-family:{SANS};max-width:760px;margin:48px auto;padding:0 20px;line-height:1.6}} li{{margin:10px 0}}</style>
</head><body><h1>SKAIRA – Logos in Markenfarben</h1><ul>{''.join(links)}</ul></body></html>
""")
    print(f"Recoloured {len(concepts)} concepts into {len(PALETTES)} palettes")


if __name__ == "__main__":
    main()
