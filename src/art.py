"""Generates the illustrated rainforest artwork (hero + placeholders), logo and icons.

Run via build.py. All artwork is original and procedurally drawn.
"""
import math
import random

GOLD = "#C5A059"


def _mix(a, b, t):
    a = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * t):02x}" for x, y in zip(a, b))


def _canopy(rng, y, amp, bump, w=1600, h=900):
    """A rolling canopy line made of rounded crowns."""
    x = -40
    d = [f"M{-40},{h} L{-40},{y}"]
    while x < w + 40:
        bw = rng.uniform(bump * 0.6, bump * 1.4)
        top = y - rng.uniform(amp * 0.3, amp)
        d.append(f"C{x + bw * 0.05:.1f},{top:.1f} {x + bw * 0.95:.1f},{top:.1f} {x + bw:.1f},{y + rng.uniform(-amp * .15, amp * .15):.1f}")
        x += bw
    d.append(f"L{w + 40},{h} Z")
    return " ".join(d)


def _emergent(rng, x, base, height, crown):
    """Tall emergent tree: slim trunk, buttress roots, flat umbrella crown."""
    top = base - height
    tw = max(3.0, crown * 0.045)
    p = [f"M{x - tw:.1f},{base} C{x - tw * 3:.1f},{base} {x - tw:.1f},{base - 20:.1f} {x - tw * .6:.1f},{top + crown * .15:.1f}",
         f"L{x + tw * .6:.1f},{top + crown * .15:.1f} C{x + tw:.1f},{base - 20:.1f} {x + tw * 3:.1f},{base} {x + tw:.1f},{base} Z"]
    blobs = []
    n = rng.randint(4, 6)
    for i in range(n):
        cx = x + (i - (n - 1) / 2) * crown / n * 1.1 + rng.uniform(-6, 6)
        cy = top + rng.uniform(-crown * .08, crown * .08) + abs(i - (n - 1) / 2) * crown * .03
        rx = crown / n * rng.uniform(.9, 1.3)
        ry = crown * rng.uniform(.11, .15)
        blobs.append(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry:.1f}"/>')
        if 0 < i < n - 1:
            blobs.append(f'<ellipse cx="{cx + rng.uniform(-8, 8):.1f}" cy="{cy - ry * .9:.1f}" rx="{rx * .8:.1f}" ry="{ry * .9:.1f}"/>')
    # branches
    br = []
    for s in (-1, 1):
        br.append(f"M{x:.1f},{top + crown * .35:.1f} Q{x + s * crown * .2:.1f},{top + crown * .15:.1f} {x + s * crown * .38:.1f},{top + crown * .05:.1f}")
    return (f'<path d="{" ".join(p)}"/>' + "".join(blobs),
            "".join(f'<path d="{q}" fill="none" stroke-width="{tw * .6:.1f}"/>' for q in br))


def forest_svg(seed=7):
    rng = random.Random(seed)
    w, h = 1600, 900
    layers = [
        (430, 60, 120, "#7f9c86", .0),
        (500, 70, 150, "#5d7f66", .0),
        (580, 80, 170, "#3f6249", .0),
        (660, 90, 190, "#27493a", .0),
        (750, 90, 210, "#173a2a", .0),
        (840, 80, 240, "#0d2a1d", .0),
    ]
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMax slice">',
           '<defs>',
           '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e2c8"/><stop offset=".45" stop-color="#c9cfb2"/><stop offset="1" stop-color="#8fa891"/></linearGradient>',
           '<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f5ed" stop-opacity="0"/><stop offset=".6" stop-color="#f7f5ed" stop-opacity=".55"/><stop offset="1" stop-color="#f7f5ed" stop-opacity="0"/></linearGradient>',
           '<radialGradient id="sun" cx=".72" cy=".18" r=".55"><stop offset="0" stop-color="#fff6d8" stop-opacity=".95"/><stop offset=".35" stop-color="#f1dca0" stop-opacity=".35"/><stop offset="1" stop-color="#f1dca0" stop-opacity="0"/></radialGradient>',
           '<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3cf" stop-opacity=".35"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></linearGradient>',
           '<radialGradient id="glow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>',
           '</defs>',
           f'<rect width="{w}" height="{h}" fill="url(#sky)"/>',
           f'<rect width="{w}" height="{h}" fill="url(#sun)"/>']
    # light rays
    for i in range(6):
        x0 = 1150 + rng.uniform(-60, 60)
        a = math.radians(100 + i * 9 + rng.uniform(-3, 3))
        x1 = x0 + math.cos(a) * 1400
        y1 = 160 + math.sin(a) * 1400
        spread = rng.uniform(30, 70)
        out.append(f'<polygon points="{x0:.0f},160 {x1 - spread:.0f},{y1:.0f} {x1 + spread:.0f},{y1:.0f}" fill="url(#ray)" opacity=".5"/>')
    for i, (y, amp, bump, col, _) in enumerate(layers):
        # emergent trees rising from this layer
        n_em = [3, 3, 2, 2, 2, 1][i]
        fill = col
        trees, branches = [], []
        for _ in range(n_em):
            x = rng.uniform(60, w - 60)
            while i >= 3 and 980 < x < 1520:
                x = rng.uniform(60, w - 60)
            height = rng.uniform(160, 260) * (0.7 + i * 0.12)
            crown = rng.uniform(200, 300) * (0.6 + i * 0.14)
            t, b = _emergent(rng, x, y + 10, height, crown)
            trees.append(t)
            branches.append(b)
        out.append(f'<g fill="{fill}">{"".join(trees)}</g><g stroke="{fill}" stroke-linecap="round">{"".join(branches)}</g>')
        out.append(f'<path d="{_canopy(rng, y, amp, bump)}" fill="{fill}"/>')
        if i < len(layers) - 1:
            out.append(f'<rect x="0" y="{y - 70}" width="{w}" height="150" fill="url(#mist)" opacity="{.9 - i * .12:.2f}"/>')
        if i == 4:
            # elevated cabin on stilts, warm window light
            cx, base = 1240, y - 6
            st = "#0d2a1d"
            out.append(f'<g fill="{st}" stroke="{st}">'
                       f'<rect x="{cx - 62}" y="{base - 128}" width="124" height="10"/>'
                       f'<rect x="{cx - 50}" y="{base - 190}" width="100" height="62"/>'
                       f'<polygon points="{cx - 70},{base - 186} {cx},{base - 236} {cx + 70},{base - 186}"/>'
                       + "".join(f'<rect x="{cx + dx}" y="{base - 120}" width="5" height="124"/>' for dx in (-58, -20, 15, 53))
                       + f'<path d="M{cx - 62},{base - 124} L{cx - 160},{base - 60}" fill="none" stroke-width="4"/>'
                       '</g>'
                       f'<circle cx="{cx - 18}" cy="{base - 160}" r="40" fill="url(#glow)" opacity=".55"/>'
                       f'<rect x="{cx - 30}" y="{base - 176}" width="22" height="26" fill="#f2c56b" opacity=".85"/>'
                       f'<rect x="{cx + 8}" y="{base - 176}" width="22" height="26" fill="#f2c56b" opacity=".6"/>')
    out.append('</svg>')
    return "".join(out)


def logo_emblem_svg():
    """Final EcoPark Africa emblem: Africa as a window onto the misty rainforest,
    gold dot on the project site in southern Cameroon, inside a gold-ringed circle."""
    import json, os
    d = json.load(open(os.path.join(os.path.dirname(__file__), "africa.json")))
    A, (sx, sy) = d["d"], d["site"]
    forest = forest_svg()
    inner = forest[forest.index(">") + 1:forest.rindex("</svg>")]
    s, tx, ty = 0.72, 56, 48
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">'
            f'<defs><clipPath id="africa"><path d="{A}"/></clipPath></defs>'
            '<circle cx="200" cy="200" r="196" fill="#103B28"/>'
            f'<circle cx="200" cy="200" r="184" fill="none" stroke="{GOLD}" stroke-width="5"/>'
            f'<g transform="translate({tx},{ty}) scale({s})"><g clip-path="url(#africa)">'
            f'<svg x="-260" y="-150" width="1000" height="563" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">{inner}</svg></g>'
            f'<path d="{A}" fill="none" stroke="{GOLD}" stroke-width="5" stroke-linejoin="round"/>'
            f'<circle cx="{sx:.1f}" cy="{sy:.1f}" r="20" fill="none" stroke="#F7F5ED" stroke-width="5"/>'
            f'<circle cx="{sx:.1f}" cy="{sy:.1f}" r="11" fill="{GOLD}"/></g></svg>')


def emblem(color=GOLD, size=None, cls="emblem"):
    return f'<img class="{cls}" src="/assets/logo-emblem.svg" alt="" width="64" height="64">'


def line_emblem(color=GOLD, size=None, cls="emblem"):
    s = f' width="{size}" height="{size}"' if size else ""
    return (f'<svg class="{cls}" viewBox="0 0 64 64"{s} aria-hidden="true" focusable="false">'
            f'<circle cx="32" cy="32" r="30" fill="none" stroke="{color}" stroke-width="1.6"/>'
            f'<path fill="{color}" d="M12 27c4-8 13-12 20-12s16 4 20 12c-5-2-10-1.6-14-2.4-2 .6-4 .8-6 .8s-4-.2-6-.8c-4 .8-9 .4-14 2.4z"/>'
            f'<path fill="{color}" d="M18 33c3-4 8.5-6 14-6s11 2 14 6c-4-1.2-8-.8-11-1.4-1 .3-2 .4-3 .4s-2-.1-3-.4c-3 .6-7 .2-11 1.4z" opacity=".75"/>'
            f'<path fill="{color}" d="M30.6 25.5h2.8l.4 21c.5 2.6 3 4 6.4 4.8H23.8c3.4-.8 5.9-2.2 6.4-4.8z"/>'
            f'<path d="M11 51.5h42" stroke="{color}" stroke-width="1.6" stroke-linecap="round"/>'
            '</svg>')


def favicon_svg():
    """Simplified emblem for browser tabs: solid Africa, gold ring and site dot (sharp at 16px)."""
    import json, os
    d = json.load(open(os.path.join(os.path.dirname(__file__), "africa.json")))
    A, (sx, sy) = d["d"], d["site"]
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">'
            '<circle cx="200" cy="200" r="200" fill="#103B28"/>'
            f'<circle cx="200" cy="200" r="182" fill="none" stroke="{GOLD}" stroke-width="16"/>'
            '<g transform="translate(64,62) scale(0.68)">'
            f'<path d="{A}" fill="#9CC5A1" stroke="#9CC5A1" stroke-width="10" stroke-linejoin="round"/>'
            f'<circle cx="{sx:.1f}" cy="{sy:.1f}" r="26" fill="{GOLD}" stroke="#103B28" stroke-width="8"/></g></svg>')


ICONS = {
    "leaf": "M5 19c0-8.3 6-14 14-14 0 8.3-6 14-14 14zM5 19l8-8",
    "tree": "M12 22v-7M8 22h8M12 3C8 3 5 5.8 5 9.2 5 12.6 8 15 12 15s7-2.4 7-5.8C19 5.8 16 3 12 3z",
    "cabin": "M3 11l9-6 9 6M5 10v6h14v-6M10 16v-3h4v3M6 16v5M18 16v5M12 16v5",
    "heart": "M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z",
    "family": "M8 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM16 9a2 2 0 100-4 2 2 0 000 4zM3.5 20v-4.5C3.5 12.5 5.5 11 8 11s4.5 1.5 4.5 4.5V20M12.5 20v-3.5c0-2.3 1.6-3.5 3.5-3.5s3.5 1.2 3.5 3.5V20",
    "star": "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
    "terrace": "M3 13h18M5 13v8M19 13v8M3 9h18M7 9V5M17 9V5M11 9V3",
    "walkway": "M2 10c5 3 15 3 20 0M2 10v4M22 10v4M7 12v6M12 12.5v6M17 12v6M2 14c5 3 15 3 20 0",
    "dining": "M7 3v8M5 3v4a2 2 0 004 0V3M7 11v10M16 3c-2 1.5-2 6 0 8v10M16 11c1.5 0 2-2.5 2-4.5S17.5 3 16 3",
    "spa": "M12 20c-5 0-9-3-9-7 3 0 6 1.2 9 4.2 3-3 6-4.2 9-4.2 0 4-4 7-9 7zM12 17c-2.2-3-2.2-7.5 0-11 2.2 3.5 2.2 8 0 11z",
    "compass": "M12 21a9 9 0 100-18 9 9 0 000 18zM15.5 8.5l-2 5-5 2 2-5z",
    "fish": "M3 12c3-4 6.5-6 10-6 4 0 7 3 8.5 6-1.5 3-4.5 6-8.5 6-3.5 0-7-2-10-6zM3 12l-1-4M3 12l-1 4M16.5 11h.01",
    "bird": "M4 14c2 0 4-1 5.5-4C11 7 13 6 15.5 6 18 6 20 8 20 10l2 .5-2 1c-.5 4-4 7.5-9 7.5-3 0-5.5-1.5-7-5zM16 9h.01M10 13l-3 5",
    "binoculars": "M6 19a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM18 19a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM9.5 15h5M4 12.5L6 5h3l1 7M20 12.5L18 5h-3l-1 7",
    "camera": "M3 8h4l2-3h6l2 3h4v11H3zM12 17a4 4 0 100-8 4 4 0 000 8z",
    "book": "M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5zM4 20.5A2.5 2.5 0 006.5 23H20v-5",
    "microscope": "M6 21h12M9 21c-3-1-4-4-3-7M10 3h4v8h-4zM12 11v3M8 14h8M14 7h3",
    "people": "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 21c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5M16 4.3a3.5 3.5 0 010 6.4M18 14.8c2 .8 3.5 2.8 3.5 6.2",
    "paw": "M12 20c-3 0-5-1.6-5-3.5S9.5 12 12 12s5 2.6 5 4.5-2 3.5-5 3.5zM6 11a1.8 1.8 0 100-3.6A1.8 1.8 0 006 11zM18 11a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM9.5 7.5a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6zM14.5 7.5a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z",
    "monkey": "M12 20a6 6 0 100-12 6 6 0 000 12zM6 12.5a2 2 0 110-4M18 12.5a2 2 0 100-4M9.5 13.5h.01M14.5 13.5h.01M10 17c1.2.8 2.8.8 4 0",
    "turtle": "M4 14c0-4 3.6-7 8-7s8 3 8 7zM20 13l2-1M6 14l-1 3M18 14l1 3M9 7.5L12 14l3-6.5",
    "frog": "M4 16c0-4 3.6-6 8-6s8 2 8 6c0 2-2 3-4 3H8c-2 0-4-1-4-3zM7.5 10a2.5 2.5 0 115 0M11.5 10a2.5 2.5 0 115 0M9 15c2 1 4 1 6 0",
    "butterfly": "M12 7v12M12 10C9 5 3 4 3 8.5c0 3 3 4.5 6 4C5.5 14 5 19 8.5 19c2 0 3.5-3 3.5-6M12 10c3-5 9-6 9-1.5 0 3-3 4.5-6 4 3.5 1.5 4 6.5.5 6.5-2 0-3.5-3-3.5-6",
    "drop": "M12 21a6 6 0 006-6c0-4.5-6-12-6-12S6 10.5 6 15a6 6 0 006 6z",
    "shield": "M12 21s7-3 7-10V5l-7-2-7 2v6c0 7 7 10 7 10zM9 12l2 2 4-4",
    "globe": "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z",
    "rain": "M7 15a4 4 0 01-.5-8A5.5 5.5 0 0117 6a4 4 0 01.5 9zM8 18l-1 3M12 18l-1 3M16 18l-1 3",
    "river": "M2 8c3 0 3-2 6-2s3 2 6 2 3-2 6-2M2 13c3 0 3-2 6-2s3 2 6 2 3-2 6-2M2 18c3 0 3-2 6-2s3 2 6 2 3-2 6-2",
    "sun": "M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
    "map": "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14",
    "hand": "M7 11l3.5-3.5a2 2 0 012.8 0L14 8l2.5-2.5M2 13l5-5 3 1M22 13l-5-5-3.5 3.5a2 2 0 01-2.8-2.8M5 15l3 3M8 13l4 4M11 12l3 3M2 13l7 7 2-1M22 13l-6 6",
    "school": "M2 9l10-5 10 5-10 5zM6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6",
    "ball": "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7l4 3-1.5 4.5h-5L8 10zM12 3v4M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5L7 18.5M8 10L3.5 8.5",
    "seed": "M12 21v-8M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 15c0-3-2.4-5.5-6-5.5 0 3 2.4 5.5 6 5.5z",
    "tools": "M14.7 6.3a4 4 0 015 5L18 13l-7-7 1.7-1.7a4 4 0 012 2zM11 6L3 14v4h4l8-8M8 17l-2-2",
    "mail": "M3 6h18v12H3zM3 7l9 6 9-6",
    "arrow": "M5 12h14M13 6l6 6-6 6",
    "search": "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
    "check": "M5 12.5l4.5 4.5L19 7.5",
    "alert": "M12 3l10 18H2zM12 10v5M12 18h.01",
    "pen": "M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4",
}


def icon(name, cls="ico"):
    return (f'<svg class="{cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'
            f'<path d="{ICONS[name]}"/></svg>')
