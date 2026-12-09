#!/usr/bin/env python3
"""Generate the SKAIRA logo concepts (SVG) and an overview page.

Usage:  python3 brand/logos/generate.py
Output: brand/logos/concept-XX-<slug>/{horizontal,icon}-{light,dark}.svg
        brand/logos/index.html (overview)

Note: wordmarks use <text> with system font stacks for exploration.
The chosen concept must be finalised with a licensed font and the text
converted to outlines (paths) before production use.
"""
from pathlib import Path
import html

OUT = Path(__file__).resolve().parent

SANS = "Inter, 'Helvetica Neue', Helvetica, Arial, 'DejaVu Sans', sans-serif"
ROUND = "Nunito, 'Varela Round', 'Arial Rounded MT Bold', 'Helvetica Neue', Arial, sans-serif"
MONO = "'JetBrains Mono', 'SF Mono', Menlo, Consolas, 'DejaVu Sans Mono', monospace"

DARK_BG = "#0B1220"


def text(x, y, size, weight, family, spans, length=None, anchor="start", spacing=0):
    """spans: list of (text, color)."""
    attrs = f'x="{x}" y="{y}" font-family="{html.escape(family)}" font-size="{size}" font-weight="{weight}"'
    if length:
        attrs += f' textLength="{length}" lengthAdjust="spacingAndGlyphs"'
    if anchor != "start":
        attrs += f' text-anchor="{anchor}"'
    if spacing:
        attrs += f' letter-spacing="{spacing}"'
    inner = "".join(f'<tspan fill="{c}">{html.escape(t)}</tspan>' for t, c in spans)
    return f"<text {attrs}>{inner}</text>"


# ---------------------------------------------------------------------------
# Concepts. Each returns (icon_markup, wordmark_markup) for a mode.
# Icons live in a 96x96 box; the wordmark starts at x=116 in a 380x96 box.
# ---------------------------------------------------------------------------



def c3(mode, uid):
    """Flow-S: an S drawn as a process flow with nodes – automation."""
    green = "#10B981"
    ink = "#14212A" if mode == "light" else "#FFFFFF"
    icon = (
        f'<path d="M70 24 H40 A12 12 0 0 0 40 48 H56 A12 12 0 0 1 56 72 H26" fill="none" '
        f'stroke="{ink}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'
        f'<circle cx="70" cy="24" r="8" fill="{green}"/>'
        f'<circle cx="26" cy="72" r="8" fill="{green}"/>'
        f'<circle cx="48" cy="48" r="5.5" fill="{green}"/>'
    )
    word = text(116, 63, 48, 700, SANS, [("skaira", ink)], length=200)
    return icon, word


def c4(mode, uid):
    """Werkstatt-Code: brackets – we build software, engineering credibility."""
    lime = "#4D7C0F" if mode == "light" else "#A3E635"
    ink = "#111827" if mode == "light" else "#E5E7EB"
    stroke = "" if mode == "light" else ' stroke="#2A3A42" stroke-width="2"'
    icon = (
        f'<rect x="1" y="1" width="94" height="94" rx="18" fill="#0E1A1F"{stroke}/>'
        + text(48, 63, 44, 700, MONO, [("[", "#A3E635"), ("s", "#FFFFFF"), ("]", "#A3E635")], anchor="middle")
    )
    word = text(116, 62, 42, 700, MONO, [("[", lime), ("skaira", ink), ("]", lime)], length=236)
    return icon, word


def c5(mode, uid):
    """Zwei Partner: two overlapping squares – Sage & Krüger, S and K."""
    orange, over = "#F97316", "#7C2D12"
    if mode == "light":
        a, s_col, ink = "#0F172A", "#FFFFFF", "#0F172A"
    else:
        a, s_col, ink, over = "#E2E8F0", "#0F172A", "#FFFFFF", "#C2410C"
    icon = (
        f'<defs><clipPath id="c5a-{uid}"><rect x="10" y="10" width="48" height="48" rx="6"/></clipPath></defs>'
        f'<rect x="10" y="10" width="48" height="48" rx="6" fill="{a}"/>'
        f'<rect x="38" y="38" width="48" height="48" rx="6" fill="{orange}"/>'
        f'<rect x="38" y="38" width="48" height="48" rx="6" fill="{over}" clip-path="url(#c5a-{uid})"/>'
        + text(25, 43, 26, 800, SANS, [("S", s_col)], anchor="middle")
        + text(72, 80, 26, 800, SANS, [("K", "#FFFFFF")], anchor="middle")
    )
    word = text(116, 64, 44, 800, SANS, [("SKAIRA", ink)], length=244, spacing=4)
    return icon, word


def c6(mode, uid):
    """Gipfel: the A as an open peak (Λ) – growth, aim high; dot = idea/AI."""
    amber = "#F59E0B"
    ink = "#111827" if mode == "light" else "#FFFFFF"
    bg, fg = ("#111827", "#FFFFFF") if mode == "light" else ("#FFFFFF", "#111827")
    icon = (
        f'<rect width="96" height="96" rx="22" fill="{bg}"/>'
        f'<path d="M26 76 L48 34 L70 76" fill="none" stroke="{fg}" stroke-width="10" '
        f'stroke-linecap="round" stroke-linejoin="round"/>'
        f'<circle cx="48" cy="19" r="6.5" fill="{amber}"/>'
    )
    word = text(116, 64, 46, 700, SANS, [("SK", ink), ("Λ", ink), ("IR", ink), ("Λ", amber)], length=236, spacing=3)
    return icon, word


def c7(mode, uid):
    """Bausteine: digital building blocks; one block moves into place."""
    coral = "#F28C6B"
    tile, ink = ("#1F5F4A", "#1F5F4A") if mode == "light" else ("#E8F3EE", "#E8F3EE")
    icon = (
        f'<rect x="10" y="10" width="34" height="34" rx="9" fill="{tile}"/>'
        f'<rect x="52" y="10" width="34" height="34" rx="9" fill="{tile}"/>'
        f'<rect x="10" y="52" width="34" height="34" rx="9" fill="{tile}"/>'
        f'<rect x="54" y="54" width="34" height="34" rx="9" fill="{coral}" transform="rotate(14 71 71)"/>'
    )
    word = text(116, 63, 50, 800, ROUND, [("skaira", ink)], length=206)
    return icon, word



# ---------------------------------------------------------------------------
# Round 2: custom monoline letters (font-independent) for elegant wordmarks.
# Glyphs are drawn on a 40-unit cap height, baseline at y=0.
# ---------------------------------------------------------------------------
GLYPHS = {
    "S": ("M19.66 -35 A10 10 0 1 0 11 -20 A10 10 0 1 1 2.34 -5", 22),
    "K": ("M0 0 V-40 M23 -40 L0 -17 M8 -25 L24 0", 24),
    "A": ("M0 0 L15 -40 L30 0", 30),
    "I": ("M0 0 V-40", 0),
    "R": ("M0 0 V-40 H11 A10 10 0 0 1 11 -20 H0 M11 -20 L22 0", 22),
    # Round 3: lying S (S rotated 90° clockwise, centred at half cap height),
    # outlined triangle A and filled triangle A.
    "~": ("M19.66 -35 A10 10 0 1 0 11 -20 A10 10 0 1 1 2.34 -5", 50),
    "△": ("M0 0 L15 -40 L30 0 Z", 30),
    "▲": ("M0 0 L15 -40 L30 0 Z", 30),
}
# lying S: rotate 90° clockwise, scale 1.25 (50 wide, 25 tall), centred at half cap height
GLYPH_PRE = {"~": "translate(0 -33.75) scale(1.25) rotate(90)"}
GLYPH_SCALE = {"~": 1.25}
GLYPH_FILLED = {"▲"}


def word_width(letters="SKAIRA", gap=14):
    return sum(GLYPHS[ch][1] for ch in letters) + gap * (len(letters) - 1)


def mono_word(x, baseline, cap, stroke, colors, gap=14, letters="SKAIRA", join="miter"):
    """Custom monoline wordmark. colors: one colour or a list per letter."""
    s = cap / 40
    if isinstance(colors, str):
        colors = [colors] * len(letters)
    parts, cx = [], 0
    for ch, col in zip(letters, colors):
        d, w = GLYPHS[ch]
        pre = GLYPH_PRE.get(ch, "")
        fill = f' fill="{col}"' if ch in GLYPH_FILLED else ""
        sw = f' stroke-width="{stroke / s / GLYPH_SCALE[ch]:.3f}"' if ch in GLYPH_SCALE else ""
        parts.append(f'<path transform="translate({cx} 0) {pre}" d="{d}" stroke="{col}"{fill}{sw}/>')
        cx += w + gap
    return (
        f'<g transform="translate({x} {baseline}) scale({s:.4f})" fill="none" '
        f'stroke-width="{stroke / s:.3f}" stroke-linejoin="{join}" stroke-miterlimit="10">'
        + "".join(parts) + "</g>"
    )


def glyph(ch, x, baseline, cap, stroke, color, join="miter"):
    return mono_word(x, baseline, cap, stroke, color, letters=ch, join=join)


def c9(mode, uid):
    """Linie: monoline S in a fine circle; pure graphite, no accent."""
    ink = "#1C1F23" if mode == "light" else "#F3F4F6"
    icon = f'<circle cx="48" cy="48" r="40" fill="none" stroke="{ink}" stroke-width="2"/>' + glyph("S", 37, 68, 40, 3, ink)
    word = mono_word(118, 62, 30, 2.4, ink, gap=17)
    return icon, word


def c10(mode, uid):
    """Prisma: an A folded from two facets; calm two-tone petrol."""
    dark, light = ("#0B3C49", "#4F8A99") if mode == "light" else ("#9CC9D3", "#4F8A99")
    ink = "#0B3C49" if mode == "light" else "#FFFFFF"
    # A from two facets; the counter (small triangle at the base) is cut into the shapes
    icon = (
        f'<polygon points="12,84 46,10 46,68.4 39,84" fill="{dark}"/>'
        f'<polygon points="50,10 84,84 57,84 50,68.4" fill="{light}"/>'
    )
    word = mono_word(118, 63, 32, 3.6, ink, gap=14)
    return icon, word


def c11(mode, uid):
    """Rahmen: precision corner marks framing an SK monogram; black + copper."""
    ink = "#111111" if mode == "light" else "#F5F5F4"
    copper = "#A9744F" if mode == "light" else "#D4A373"
    icon = (
        f'<path d="M12 34 V12 H34 M84 62 V84 H62" fill="none" stroke="{copper}" stroke-width="3"/>'
        + mono_word(26.4, 64, 32, 2.6, ink, gap=10, letters="SK")
    )
    word = mono_word(118, 62, 30, 2.4, ink, gap=17)
    return icon, word


def c12(mode, uid):
    """Konstellation: three connected points – process, network, collaboration."""
    ink = "#102A43" if mode == "light" else "#E6EEF5"
    teal = "#14B8A6"
    icon = (
        f'<path d="M24 68 L48 26 L72 58 Z" fill="none" stroke="{ink}" stroke-width="2.2" stroke-linejoin="round"/>'
        f'<circle cx="24" cy="68" r="7" fill="{ink}"/>'
        f'<circle cx="48" cy="26" r="7" fill="{ink}"/>'
        f'<circle cx="72" cy="58" r="7" fill="{teal}"/>'
    )
    word = mono_word(118, 63, 32, 3.2, ink, gap=15)
    return icon, word


def c13(mode, uid):
    """Zwei Hälften: two offset half-discs – two partners, one whole."""
    ink = "#1F2933" if mode == "light" else "#F1F5F9"
    blue = "#3B5BDB" if mode == "light" else "#748FFC"
    icon = (
        f'<path d="M45 24 A28 28 0 0 0 45 80 Z" fill="{ink}"/>'
        f'<path d="M51 16 A28 28 0 0 1 51 72 Z" fill="{blue}"/>'
    )
    word = mono_word(118, 63, 32, 3.2, ink, gap=15)
    return icon, word


SERIF = "'Cormorant Garamond', 'Playfair Display', Georgia, 'Times New Roman', 'DejaVu Serif', serif"


def c14(mode, uid):
    """Klassik: serif capitals with a fine rule – the consultancy look."""
    ink = "#1B2430" if mode == "light" else "#F4F1EA"
    icon = (
        f'<rect x="8" y="8" width="80" height="80" fill="none" stroke="{ink}" stroke-width="1.6"/>'
        + text(48, 66, 50, 500, SERIF, [("S", ink)], anchor="middle")
    )
    word = (
        text(117, 56, 38, 500, SERIF, [("SKAIRA", ink)], length=228, spacing=8)
        + f'<path d="M118 72 H344" stroke="{ink}" stroke-width="1"/>'
        + text(117, 88, 10, 500, SANS, [("DIGITALE LÖSUNGEN · KI", ink)], length=150, spacing=3)
    )
    return icon, word


def c15(mode, uid):
    """Schnittmenge: two fine circles, their overlap filled – integration."""
    ink = "#1F3D36" if mode == "light" else "#E3F1EC"
    mint = "#5FA58F"
    icon = (
        f'<defs><clipPath id="c15c-{uid}"><circle cx="37" cy="48" r="24"/></clipPath></defs>'
        f'<circle cx="59" cy="48" r="24" fill="{mint}" clip-path="url(#c15c-{uid})"/>'
        f'<circle cx="37" cy="48" r="24" fill="none" stroke="{ink}" stroke-width="2.4"/>'
        f'<circle cx="59" cy="48" r="24" fill="none" stroke="{ink}" stroke-width="2.4"/>'
    )
    word = mono_word(118, 62, 30, 2.6, ink, gap=17)
    return icon, word


def c16(mode, uid):
    """Portal: a fine arch – the gateway into digital; one warm point."""
    ink = "#23395B" if mode == "light" else "#E8EEF6"
    terra = "#E07A5F"
    icon = (
        f'<path d="M26 82 V44 A22 22 0 0 1 70 44 V82" fill="none" stroke="{ink}" stroke-width="3"/>'
        f'<path d="M38 82 V50 A10 10 0 0 1 58 50 V82" fill="none" stroke="{ink}" stroke-width="1.6"/>'
        f'<circle cx="48" cy="30" r="4.5" fill="{terra}"/>'
    )
    word = mono_word(118, 63, 32, 2.8, ink, gap=16)
    return icon, word


# ---------------------------------------------------------------------------
# Round 3: lying S + triangle A's, in the brand palette (Kohle/Pergament/Signalrot)
# ---------------------------------------------------------------------------
K_INK, K_CREAM, K_RED = "#1C1C1C", "#EDE6D8", "#B3261E"


def r3ink(mode):
    return K_INK if mode == "light" else K_CREAM


def wave(cx, cy, size, stroke, col):
    """Lying S centred at (cx, cy); size = its width."""
    cap = size * 0.8  # the lying S is 50 units wide on a 40-unit cap
    return mono_word(cx - size / 2, cy + cap / 2, cap, stroke, col, letters="~")


def poly(points, fill="none", stroke=None, width=0):
    st = f' stroke="{stroke}" stroke-width="{width}" stroke-linejoin="miter"' if stroke else ""
    return f'<polygon points="{points}" fill="{fill}"{st}/>'


def c17(mode, uid):
    """Welle: thin lines, outlined triangles; the lying S in a circle."""
    ink = r3ink(mode)
    icon = f'<circle cx="48" cy="48" r="40" fill="none" stroke="{ink}" stroke-width="2"/>' + wave(48, 48, 44, 3, ink)
    return icon, mono_word(118, 62, 30, 2.4, ink, gap=16, letters="~K△IR△")


def c18(mode, uid):
    """Massiv: solid triangles with fine letters; icon stacks wave over triangle."""
    ink = r3ink(mode)
    icon = wave(48, 26, 40, 3.4, ink) + poly("28,84 48,44 68,84", fill=ink)
    return icon, mono_word(118, 62, 30, 2.6, ink, gap=15, letters="~K▲IR▲")


def c19(mode, uid):
    """Gipfel & Welle: a red peak above the wave; last A in red."""
    ink = r3ink(mode)
    icon = poly("24,62 48,16 72,62", fill=K_RED) + wave(48, 78, 50, 3.6, ink)
    word = mono_word(118, 62, 30, 2.6, [ink, ink, ink, ink, ink, K_RED], gap=15, letters="~K▲IR▲")
    return icon, word


def c20(mode, uid):
    """Kräftig: bold strokes, the lying S in red; solid app-style tile."""
    ink = r3ink(mode)
    bg, fg = (K_INK, K_CREAM) if mode == "light" else (K_CREAM, K_INK)
    icon = (f'<rect width="96" height="96" rx="20" fill="{bg}"/>'
            + poly("38,44 48,24 58,44", fill=K_RED) + wave(48, 62, 52, 6, fg))
    word = mono_word(118, 63, 32, 4.2, [K_RED, ink, ink, ink, ink, ink], gap=13, letters="~K△IR△")
    return icon, word


def c21(mode, uid):
    """Zwei Dreiecke: both A's as red solids; icon nests a red triangle in a fine one."""
    ink = r3ink(mode)
    icon = poly("14,84 48,14 82,84", stroke=ink, width=3) + poly("34,76 48,48 62,76", fill=K_RED)
    word = mono_word(118, 62, 30, 2.4, [ink, ink, K_RED, ink, ink, K_RED], gap=15, letters="~K▲IR▲")
    return icon, word


def c22(mode, uid):
    """Segel: a red sail riding the wave – movement, journey, forward."""
    ink = r3ink(mode)
    icon = poly("32,60 54,12 66,60", fill=K_RED) + wave(48, 74, 64, 3.8, ink)
    return icon, mono_word(118, 62, 30, 2.6, ink, gap=15, letters="~K▲IR▲")


def c23(mode, uid):
    """Verschachtelt: the lying S inside the A; compact, logotype-like spacing."""
    ink = r3ink(mode)
    icon = poly("10,84 48,12 86,84", stroke=ink, width=3) + wave(48, 64, 30, 2.8, K_RED)
    word = mono_word(118, 62, 30, 2.8, [ink, ink, ink, ink, ink, K_RED], gap=10, letters="~K△IR△")
    return icon, word


def c24(mode, uid):
    """Wellenrahmen: a red wave in a fine rounded frame; airy wordmark."""
    ink = r3ink(mode)
    icon = (f'<rect x="8" y="8" width="80" height="80" rx="18" fill="none" stroke="{ink}" stroke-width="2.4"/>'
            + wave(48, 48, 50, 4, K_RED))
    return icon, mono_word(118, 62, 28, 2.2, ink, gap=18, letters="~K△IR△")


ROUND3 = [
    ("17", "welle", "Welle", c17,
     "Das liegende S als Welle, die A als feine Dreiecke. Ganz in Kohle, sehr ruhig. Zeichen: die Welle im Kreis.",
     [K_INK, K_CREAM]),
    ("18", "massiv", "Massiv", c18,
     "Gefüllte Dreiecke als A geben dem feinen Schriftzug Gewicht und Rhythmus. Zeichen: Welle über Dreieck, gestapelt.",
     [K_INK, K_CREAM]),
    ("19", "gipfel-welle", "Gipfel & Welle", c19,
     "Ein roter Gipfel über der Welle: Ziel und Bewegung. Das letzte A ist rot und schließt den Namen ab.",
     [K_INK, K_CREAM, K_RED]),
    ("20", "kraeftig", "Kräftig", c20,
     "Kräftige Linien, das liegende S in Rot als Erkennungszeichen. Zeichen als App-Kachel: Welle mit kleinem roten Dreieck.",
     [K_INK, K_CREAM, K_RED]),
    ("21", "zwei-dreiecke", "Zwei Dreiecke", c21,
     "Beide A als rote, gefüllte Dreiecke: ein klarer Rhythmus im Namen. Zeichen: rotes Dreieck im feinen Dreieck.",
     [K_INK, K_CREAM, K_RED]),
    ("22", "segel", "Segel", c22,
     "Ein rotes Segel auf der Welle: Aufbruch, Fahrt aufnehmen, Kurs halten. Erzählt eine Geschichte und bleibt im Kopf.",
     [K_INK, K_CREAM, K_RED]),
    ("23", "verschachtelt", "Verschachtelt", c23,
     "Das liegende S sitzt im A: S und A, Sage und AI, in einem Zeichen. Kompakter Schriftzug, letztes Dreieck rot.",
     [K_INK, K_CREAM, K_RED]),
    ("24", "wellenrahmen", "Wellenrahmen", c24,
     "Eine rote Welle in einem feinen Rahmen, dazu ein luftiger Schriftzug. Leicht und elegant.",
     [K_INK, K_CREAM, K_RED]),
]


ROUND2 = [
    ("09", "linie", "Linie", c9,
     "Eigens gezeichnete Linienbuchstaben mit offenem Λ und weiter Laufweite; als Zeichen ein feines S im Kreis. Reduziert, zeitlos, wie ein Architekturbüro. Ganz ohne Akzentfarbe.",
     ["#1C1F23"]),
    ("10", "prisma", "Prisma", c10,
     "Ein A aus zwei gefalteten Facetten, unten mit ausgeschnittenem Dreieck. Ruhige Zweiton-Petrolfarbe. Wirkt hochwertig und klar, funktioniert sehr gut als Favicon.",
     ["#0B3C49", "#4F8A99"]),
    ("11", "rahmen", "Rahmen", c11,
     "Feine Eckmarken wie ein Sucher umrahmen das Monogramm SK. Schwarz mit Kupfer. Steht für Präzision und Fokus, elegant und persönlich zugleich.",
     ["#111111", "#A9744F"]),
    ("12", "konstellation", "Konstellation", c12,
     "Drei verbundene Punkte: Prozess, Netzwerk, Zusammenarbeit. Ein Punkt in Türkis als Ziel. Erzählt Automatisierung, ohne technisch-kühl zu wirken.",
     ["#102A43", "#14B8A6"]),
    ("13", "zwei-haelften", "Zwei Hälften", c13,
     "Zwei versetzte Halbkreise ergeben ein Ganzes: zwei Partner, ein Unternehmen. Abstrakt und souverän, wie man es von Beratungen kennt.",
     ["#1F2933", "#3B5BDB"]),
    ("14", "klassik", "Klassik", c14,
     "Serifen-Versalien mit feiner Linie und Unterzeile, Zeichen ein S im Rahmen. Der seriöseste Auftritt, eher Beratung als Agentur. Schrift ist noch Platzhalter.",
     ["#1B2430"]),
    ("15", "schnittmenge", "Schnittmenge", c15,
     "Zwei feine Kreise, die Schnittmenge gefüllt: Integration von Systemen, Zusammenarbeit mit dem Kunden. Ruhiges Tannengrün.",
     ["#1F3D36", "#5FA58F"]),
    ("16", "portal", "Portal", c16,
     "Ein feiner Bogen als Tor ins Digitale, darüber ein warmer Punkt. Architektonisch, einladend, mit einer persönlichen Note.",
     ["#23395B", "#E07A5F"]),
]

ROUND1 = [
    ("03", "flow-s", "Flow-S", c3,
     "Ein S als Prozessfluss mit Knoten, wie ein Workflow oder eine Leiterbahn. Erzählt Automatisierung und Prozessoptimierung, ohne KI-Klischee.",
     ["#14212A", "#10B981"]),
    ("04", "werkstatt-code", "Werkstatt-Code", c4,
     "Eckige Klammern aus dem Code: wir bauen Software. Monospace-Schrift für technische Glaubwürdigkeit. Stark bei IT-Leitern, etwas kühler für kleine Betriebe.",
     ["#0E1A1F", "#A3E635"]),
    ("05", "zwei-partner", "Zwei Partner", c5,
     "Zwei überlappende Quadrate mit S und K: Sage & Krüger. Die Schnittmenge ist das Gemeinsame. Persönlich, solide, klassisch-schweizerisch.",
     ["#0F172A", "#F97316"]),
    ("06", "gipfel", "Gipfel", c6,
     "Das A als offener Gipfel (Λ) mit Punkt: Wachstum, Ziel, Idee. Im Schriftzug werden beide A zu Λ, das letzte in Bernstein. Markant und modern.",
     ["#111827", "#F59E0B"]),
    ("07", "bausteine", "Bausteine", c7,
     "Vier digitale Bausteine, einer wird gerade eingesetzt: Realisierung, Websites, Produkte. Warm und nahbar, ideal für Restaurants, Handwerk, kleine Betriebe.",
     ["#1F5F4A", "#F28C6B"]),
]


def svg(view_w, body, title):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {view_w} 96" role="img" aria-label="{title}">'
        f"<title>{title}</title>{body}</svg>\n"
    )


def main():
    sections = []
    for title, concepts in (("Runde 3 – liegendes S & Dreiecke", ROUND3), ("Runde 2 – elegant & professionell", ROUND2), ("Runde 1 – zum Vergleich", ROUND1)):
      cards = []
      for num, slug, name, fn, why, palette in concepts:
        folder = OUT / f"concept-{num}-{slug}"
        folder.mkdir(exist_ok=True)
        files = {}
        for mode in ("light", "dark"):
            icon, word = fn(mode, f"{mode}-h")
            (folder / f"horizontal-{mode}.svg").write_text(svg(380, f"<g>{icon}</g><g>{word}</g>", "SKAIRA"))
            icon_only, _ = fn(mode, f"{mode}-i")
            (folder / f"icon-{mode}.svg").write_text(svg(96, icon_only, "SKAIRA"))
            files[mode] = folder.name
        chips = "".join(f'<span class="chip" style="background:{c}"></span><code>{c}</code>' for c in palette)
        f = folder.name
        cards.append(f"""
<article class="card">
  <header><span class="num">{num}</span><h2>{html.escape(name)}</h2></header>
  <div class="row">
    <div class="tile light"><img src="{f}/horizontal-light.svg" alt="Konzept {num} {html.escape(name)}, hell"></div>
    <div class="tile dark"><img src="{f}/horizontal-dark.svg" alt="Konzept {num} {html.escape(name)}, dunkel"></div>
  </div>
  <div class="sizes">
    <img src="{f}/icon-light.svg" width="96" height="96" alt="Symbol 96 px">
    <img src="{f}/icon-light.svg" width="48" height="48" alt="Symbol 48 px">
    <img src="{f}/icon-light.svg" width="32" height="32" alt="Symbol 32 px">
    <img src="{f}/icon-light.svg" width="16" height="16" alt="Symbol 16 px (Favicon)">
    <span class="darkicons"><img src="{f}/icon-dark.svg" width="48" height="48" alt="Symbol dunkel 48 px"><img src="{f}/icon-dark.svg" width="16" height="16" alt="Symbol dunkel 16 px"></span>
  </div>
  <div class="header-mock"><img src="{f}/horizontal-light.svg" alt="" height="32"><nav>Leistungen · Projekte · Pakete · Über uns</nav><span class="cta">Erstgespräch buchen</span></div>
  <p>{html.escape(why)}</p>
  <div class="palette">{chips}</div>
</article>""")
      sections.append(f'<h2 class="round">{html.escape(title)}</h2><div class="grid">{"".join(cards)}</div>')

    page = f"""<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SKAIRA – Logo-Konzepte</title>
<style>
  :root {{ --ink:#14212A; --muted:#52616B; --line:#D8DEE2; --bg:#F4F6F7; }}
  * {{ box-sizing:border-box; }}
  body {{ margin:0; font-family:{SANS}; color:var(--ink); background:var(--bg); }}
  .wrap {{ max-width:1200px; margin:0 auto; padding:48px 24px 80px; }}
  h1 {{ font-size:clamp(28px,4vw,44px); margin:0 0 8px; }}
  .lead {{ color:var(--muted); max-width:70ch; margin:0 0 32px; line-height:1.5; }}
  .grid {{ display:grid; grid-template-columns:repeat(auto-fill,minmax(520px,1fr)); gap:24px; }}
  @media (max-width:600px) {{ .grid {{ grid-template-columns:1fr; }} }}
  .card {{ background:#fff; border:1px solid var(--line); border-radius:14px; padding:20px; }}
  .card header {{ display:flex; align-items:baseline; gap:12px; margin-bottom:12px; }}
  .num {{ font-family:{MONO}; color:var(--muted); font-size:14px; }}
  h2 {{ margin:0; font-size:22px; }}
  .row {{ display:grid; grid-template-columns:1fr 1fr; gap:12px; }}
  .tile {{ border-radius:10px; padding:20px 16px; display:flex; align-items:center; justify-content:center; min-height:110px; }}
  .tile img {{ width:100%; max-width:240px; height:auto; }}
  .light {{ background:#fff; border:1px solid var(--line); }}
  .dark {{ background:{DARK_BG}; }}
  .sizes {{ display:flex; align-items:flex-end; gap:16px; margin:16px 0; flex-wrap:wrap; }}
  .darkicons {{ display:inline-flex; align-items:flex-end; gap:12px; background:{DARK_BG}; padding:8px; border-radius:8px; }}
  .header-mock {{ display:flex; align-items:center; gap:16px; border:1px solid var(--line); border-radius:10px; padding:10px 14px; font-size:13px; color:var(--muted); }}
  .header-mock img {{ height:32px; width:auto; }}
  .header-mock nav {{ flex:1; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }}
  .cta {{ background:var(--ink); color:#fff; padding:6px 10px; border-radius:6px; white-space:nowrap; }}
  p {{ line-height:1.5; color:var(--muted); margin:14px 0 10px; }}
  .palette {{ display:flex; align-items:center; gap:6px; font-size:12px; }}
  .chip {{ width:18px; height:18px; border-radius:4px; display:inline-block; border:1px solid var(--line); }}
  code {{ font-family:{MONO}; margin-right:10px; }}
  .round {{ font-size:18px; margin:40px 0 16px; color:var(--muted); font-weight:600; }}
  footer {{ margin-top:40px; color:var(--muted); font-size:14px; }}
</style>
</head>
<body>
<main class="wrap">
  <h1>SKAIRA – Logo-Konzepte</h1>
  <p class="lead">Jedes Konzept als horizontales Logo (hell und dunkel), Symbol in 96 / 48 / 32 / 16 px (Favicon-Test) und im Header-Kontext. Erste Entwürfe zur Auswahl: Schriften sind Platzhalter (Systemschriften) und werden für das finale Logo durch eine lizenzierte Schrift ersetzt und in Pfade umgewandelt.</p>
  {''.join(sections)}
  <footer>SKAIRA ist eine Marke der Sage-und-Krüger GbR · Konzeptstand: Entwurf</footer>
</main>
</body>
</html>
"""
    (OUT / "index.html").write_text(page)
    print(f"Wrote {len(ROUND3) + len(ROUND2) + len(ROUND1)} concepts to {OUT}")


if __name__ == "__main__":
    main()
