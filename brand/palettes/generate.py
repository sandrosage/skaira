#!/usr/bin/env python3
"""Generate SKAIRA colour palette explorations (hero mock + swatches + contrast).

Usage:  python3 brand/palettes/generate.py
Output: brand/palettes/palette-XX-<slug>.svg and brand/palettes/index.html
"""
import html
import sys
from pathlib import Path

OUT = Path(__file__).resolve().parent
sys.path.insert(0, str(OUT.parent / "logos"))
from generate import mono_word, SANS  # noqa: E402  (reuse the custom wordmark)

# (num, slug, name, primary, secondary, accent, mood)
PALETTES = [
    ("00b", "midnight-ivory-lime", "Vorschlag: Midnight, Ivory & Neon Lime", ("Midnight", "#08090B"), ("Ivory", "#FAF8F3"), ("Neon Lime", "#CDF22B"),
     "Eigener Vorschlag: fast schwarzes Midnight, weiches Ivory und leuchtendes Neon-Limettengrün. Modern, tech-nah, sehr kontraststark. Lime funktioniert nur auf Schwarz, nicht auf Ivory."),
    ("00", "kohle-pergament-signalrot", "Gewählt: Kohle, Pergament & Signalrot", ("Kohle", "#1C1C1C"), ("Pergament", "#EDE6D8"), ("Signalrot", "#B3261E"),
     "Eigene Wahl: fast schwarzes Kohlegrau, warmes Pergament und ein tiefes Signalrot. Klassisch-editorial wie eine gute Zeitung oder ein Schweizer Plakat: klar, selbstbewusst, zeitlos."),
    ("01", "mitternacht-messing", "Mitternacht & Messing", ("Mitternacht", "#14213D"), ("Silbergrau", "#F1F3F6"), ("Messing", "#B08D57"),
     "Tiefes Nachtblau mit gedämpftem Messing: der klassische Auftritt von Kanzleien und Privatbanken, übertragen auf Technologie. Ruhig, vertrauenswürdig, hochwertig."),
    ("02", "schiefer-rost", "Schiefer & Rost", ("Schiefer", "#2F3E4E"), ("Wolkengrau", "#EDF0F3"), ("Rost", "#A9572F"),
     "Kühles Schiefergrau-Blau mit warmem Rost. Sachlich und ingenieurhaft, der Akzent bringt Handwerk und Wärme hinein."),
    ("03", "tiefsee-ziegel", "Tiefsee & Ziegel", ("Tiefsee", "#0F3A40"), ("Eisgrau", "#EEF2F2"), ("Ziegel", "#A8573D"),
     "Sehr dunkles Petrol mit Ziegelrot: die gereifte Version von Petrol & Kupfer. Technisch und doch bodenständig."),
    ("04", "racing-bordeaux", "Racing Green & Bordeaux", ("Racing Green", "#1B3B32"), ("Kreide", "#EFF1EE"), ("Bordeaux", "#8C2F45"),
     "Britisches Rennsportgrün mit Bordeaux: traditionsreich, souverän, unverwechselbar. Der Akzent ist dunkel und edel statt laut."),
    ("05", "espresso-stahlblau", "Espresso & Stahlblau", ("Espresso", "#2B2420"), ("Leinengrau", "#F3F0EC"), ("Stahlblau", "#3F7299"),
     "Ein warmes Fast-Schwarz mit kühlem Stahlblau als Akzent. Wirkt wie ein Designstudio: reduziert, warm, sehr erwachsen."),
    ("06", "tinte-aprikose", "Tinte & Aprikose", ("Tinte", "#1A1F2B"), ("Papierweiß", "#F4F1EC"), ("Aprikose", "#E3A27A"),
     "Tintenschwarz mit sanfter Aprikose. Fast monochrom und sehr elegant, der Akzent ist freundlich, aber zurückhaltend."),
    ("07", "graphitviolett-olivgold", "Graphitviolett & Olivgold", ("Graphitviolett", "#2E2A3F"), ("Nebelgrau", "#F0EFF3"), ("Olivgold", "#A89B4A"),
     "Ein dunkles, violettstichiges Graphit mit Olivgold. Eigenständig, ohne bunt zu sein, mit einem Hauch von Understatement."),
    ("08", "marine-lachs", "Marine & Lachs", ("Marine", "#1F3550"), ("Hellgrau", "#EFF2F5"), ("Lachs", "#D9785F"),
     "Mittleres Marineblau mit mattem Lachston. Die zugänglichste der professionellen Varianten, seriös und trotzdem warm."),
]


def lum(hex_):
    r, g, b = (int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4  # noqa: E731
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def on(color):
    """Best text colour (white or near-black) on a background."""
    return "#FFFFFF" if contrast(color, "#FFFFFF") >= contrast(color, "#14181C") else "#14181C"


def t(x, y, size, weight, fill, s, anchor="start", opacity=1, spacing=0):
    return (f'<text x="{x}" y="{y}" font-family="{html.escape(SANS)}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" fill-opacity="{opacity}" text-anchor="{anchor}" letter-spacing="{spacing}">{html.escape(s)}</text>')


def card(p, s, a):
    (pn, P), (sn, S), (an, A) = p, s, a
    btn_txt = on(A)
    c_white_p = contrast("#FFFFFF", P)
    c_p_s = contrast(P, S)
    c_btn = contrast(btn_txt, A)
    ok = lambda r: "✓" if r >= 4.5 else ("groß ✓" if r >= 3 else "✗")  # noqa: E731
    sw = ""
    for i, (role, name, col) in enumerate((("Primär", pn, P), ("Sekundär", sn, S), ("Akzent", an, A))):
        x = 32 + i * 200
        border = f' stroke="{P}" stroke-opacity="0.25"' if col == S else ""
        sw += (f'<rect x="{x}" y="272" width="44" height="44" rx="8" fill="{col}"{border}/>'
               + t(x + 56, 288, 13, 700, P, f"{name}") + t(x + 56, 306, 11, 500, P, f"{role} · {col}", opacity=0.75))
    checks = (f"Weiß auf {pn} {c_white_p:.1f}:1 {ok(c_white_p)}   ·   {pn} auf {sn} {c_p_s:.1f}:1 {ok(c_p_s)}   ·   "
              f"Button-Text auf {an} {c_btn:.1f}:1 {ok(c_btn)}")
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" role="img" aria-label="Palette {html.escape(pn)}, {html.escape(sn)}, {html.escape(an)}">
<rect width="640" height="250" fill="{P}"/>
<g transform="translate(470 34) scale(1.45)">
  <polygon points="12,84 46,10 46,68.4 39,84" fill="{S}" fill-opacity="0.92"/>
  <polygon points="50,10 84,84 57,84 50,68.4" fill="{A}"/>
</g>
<g transform="translate(32 26) scale(0.3)">
  <polygon points="12,84 46,10 46,68.4 39,84" fill="{S}"/>
  <polygon points="50,10 84,84 57,84 50,68.4" fill="{A}"/>
</g>
{mono_word(70, 51, 15, 1.4, "#FFFFFF", gap=17)}
{t(300, 49, 11, 500, "#FFFFFF", "Leistungen     Projekte     Pakete     Über uns", opacity=0.8)}
{t(32, 116, 29, 700, "#FFFFFF", "Digitale Lösungen,")}
{t(32, 150, 29, 700, "#FFFFFF", "die wirklich arbeiten.")}
{t(32, 180, 13, 400, "#FFFFFF", "Websites, Automatisierung und KI für den Mittelstand.", opacity=0.85)}
<rect x="32" y="200" width="168" height="34" rx="6" fill="{A}"/>
{t(116, 222, 13, 700, btn_txt, "Erstgespräch buchen", anchor="middle")}
<rect x="212" y="200" width="144" height="34" rx="6" fill="none" stroke="#FFFFFF" stroke-opacity="0.7"/>
{t(284, 222, 13, 600, "#FFFFFF", "Projekte ansehen", anchor="middle")}
<rect y="250" width="640" height="130" fill="{S}"/>
{sw}
{t(32, 352, 10.5, 500, P, checks, opacity=0.85)}
</svg>
"""


def main():
    cards = []
    for num, slug, name, p, s, a, mood in PALETTES:
        f = f"palette-{num}-{slug}.svg"
        (OUT / f).write_text(card(p, s, a))
        cards.append(f"""<article class="card"><img src="{f}" alt="Palette {num} {html.escape(name)} als Website-Hero">
<h2><span>{num}</span> {html.escape(name)}</h2><p>{html.escape(mood)}</p>
<code>{p[1]} · {s[1]} · {a[1]}</code></article>""")
    page = f"""<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>SKAIRA – Farbpaletten</title>
<style>
body{{margin:0;font-family:{SANS};background:#F4F5F6;color:#14181C}}
.wrap{{max-width:1240px;margin:0 auto;padding:48px 24px 80px}}
h1{{font-size:clamp(28px,4vw,42px);margin:0 0 8px}}
.lead{{color:#52616B;max-width:72ch;line-height:1.5;margin:0 0 32px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,520px),1fr));gap:24px}}
.card{{background:#fff;border:1px solid #DDE2E5;border-radius:14px;overflow:hidden}}
.card img{{display:block;width:100%;height:auto}}
.card h2{{font-size:20px;margin:16px 20px 4px}} .card h2 span{{color:#8A949B;font-weight:500;margin-right:6px}}
.card p{{margin:0 20px 10px;line-height:1.5;color:#52616B}} code{{display:block;margin:0 20px 18px;font-size:13px;color:#52616B}}
</style></head><body><main class="wrap">
<h1>SKAIRA – Farbpaletten</h1>
<p class="lead">Je drei Farben: Primär (dominant, Hero und Logo), Sekundär (ruhiger Grund für helle Bereiche) und Akzent (Komplementärfarbe, nur für Buttons und Highlights). Schwarz und Weiß für Text kommen dazu. Logo-Platzhalter: Konzept „Prisma“ mit gezeichnetem Schriftzug. Kontrastwerte nach WCAG.</p>
<div class="grid">{''.join(cards)}</div></main></body></html>
"""
    (OUT / "index.html").write_text(page)
    print(f"Wrote {len(PALETTES)} palettes to {OUT}")


if __name__ == "__main__":
    main()
