#!/usr/bin/env python3
"""Builds the EcoPark Africa static site into ../site

Usage:  python3 src/build.py
Content lives in src/content/<lang>.py. Photos go in site/assets/img/<key>.jpg
(see IMAGES.md); any slot without a photo shows the illustrated placeholder.
"""
import hashlib
import html
import importlib.util
import json
import os
import re
import shutil
from datetime import date

import art

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")
OUT = os.path.join(ROOT, "site")
DOMAIN = "https://ecoparkafrica.com"
FOUNDATION = "https://www.tsolepoufoundation.org"
LANGS = ["en", "fr", "es"]          # English first, then French, then Spanish
LOCALE = {"en": "en_GB", "fr": "fr_FR", "es": "es_ES"}

# page key -> url slug (same slugs in every language)
SLUGS = {
    "home": "", "about": "about", "wellness": "wellness-retreat", "stay": "stay", "experiences": "experiences",
    "medicinal-plants": "medicinal-plants", "conservation": "conservation",
    "research-education": "research-education", "central-africa": "discover-central-africa",
    "gallery": "gallery", "foundation": "our-foundation", "partnerships": "partnerships", "agriculture": "sustainable-agriculture",
    "contact": "contact", "journal": "development-journal", "register-interest": "register-interest",
    "legal": "legal-notice", "privacy": "privacy", "thank-you": "thank-you",
}
MENU = ["home", "about", "wellness", "stay", "experiences", "medicinal-plants", "conservation",
        "research-education", "central-africa", "gallery", "foundation", "agriculture", "partnerships", "journal", "contact"]
QUICK = ["wellness", "stay", "experiences", "foundation"]
NOINDEX = {"thank-you"}

# social links: fill in when accounts exist, e.g. ("Instagram", "IG", "https://instagram.com/...")
SOCIAL = []

E = html.escape


def load(lang):
    spec = importlib.util.spec_from_file_location(lang, os.path.join(SRC, "content", f"{lang}.py"))
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def url(lang, key, anchor=""):
    pre = "" if lang == "en" else f"/{lang}"
    s = SLUGS[key]
    return f"{pre}/{s + '/' if s else ''}{anchor}" or "/"


def href(lang, h):
    """'@about#x' -> language url; anything else untouched."""
    if h.startswith("@"):
        key, _, anc = h[1:].partition("#")
        return url(lang, key, f"#{anc}" if anc else "")
    return h


def rich(lang, s):
    """Minimal inline markup: *em*, **strong**, [text](@page)."""
    s = E(s)
    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", lambda m: f'<a href="{E(href(lang, html.unescape(m.group(2))))}">{m.group(1)}</a>', s)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\*(.+?)\*", r"<em>\1</em>", s)
    return s


# ---------- images ----------
IMG_DIR = os.path.join(OUT, "assets", "img")


def photo(key):
    for ext in ("jpg", "jpeg", "webp", "png"):
        if os.path.exists(os.path.join(IMG_DIR, f"{key}.{ext}")):
            return f"/assets/img/{key}.{ext}"
    return None


def slot(key, alt="", ico=None, concept=None, eager=False, cls="media"):
    """An image slot: real photo if present, otherwise the illustrated placeholder."""
    badge = f'<span class="badge">{E(concept)}</span>' if concept else ""
    src = photo(key) if key else None
    if src:
        inner = f'<img src="{src}" alt="{E(alt)}"{"" if eager else " loading=\"lazy\""} decoding="async">'
    else:
        h = int(hashlib.md5((key or "x").encode()).hexdigest(), 16)
        px, t1, t2 = h % 100, (h >> 8) % 20 / 100, .25 + (h >> 16) % 30 / 100
        ic = f'<span class="ph-ico">{art.icon(ico)}</span>' if ico else ""
        inner = (f'<div class="ph" role="img" aria-label="{E(alt)}" data-photo="{E(key or "")}" '
                 f'style="--px:{px}%;--t1:{t1:.2f};--t2:{t2:.2f}">{ic}</div>')
    return f'<div class="{cls}">{badge}{inner}</div>'


def hero_bg(key, alt):
    vid = os.path.join(OUT, "assets", "video", f"{key}.mp4")
    if os.path.exists(vid):
        poster = photo(key) or ""
        return (f'<div class="hero-bg"><video autoplay muted loop playsinline poster="{poster}" aria-hidden="true">'
                f'<source src="/assets/video/{key}.mp4" type="video/mp4"></video></div>')
    src = photo(key)
    if src:
        return f'<div class="hero-bg"><img src="{src}" alt="{E(alt)}" fetchpriority="high"></div>'
    return f'<div class="hero-bg"><div class="ph" role="img" aria-label="{E(alt)}" data-photo="{E(key)}"></div></div>'


# ---------- section renderers ----------
def btns(lang, ctas, dark=True):
    out = []
    for i, c in enumerate(ctas):
        label, h = c[0], c[1]
        style = c[2] if len(c) > 2 else ("gold" if i == 0 else ("light" if dark else "line"))
        ext = ' target="_blank" rel="noopener"' if h.startswith("http") else ""
        out.append(f'<a class="btn btn-{style}" href="{E(href(lang, h))}"{ext}>{E(label)}{art.icon("arrow")}</a>')
    return f'<div class="btns">{"".join(out)}</div>'


def head(s, center=False, h="h2"):
    parts = []
    if s.get("eyebrow"):
        parts.append(f'<span class="eyebrow">{E(s["eyebrow"])}</span>')
    if s.get("h2"):
        parts.append(f'<{h} class="h2">{s["h2"]}</{h}>')
    if s.get("lead"):
        parts.append(f'<p class="lead">{E(s["lead"])}</p>')
    if not parts:
        return ""
    return f'<header class="sec-head rv{" center" if center else ""}">{"".join(parts)}</header>'


def sec_class(s, base="sec"):
    tone = s.get("tone")
    return f'{base}{" " + tone if tone else ""}'


def r_hero(lang, s, ui, ctx):
    return (f'<section class="hero">{hero_bg(s["img"], s.get("alt", ""))}'
            f'<div class="wrap"><p class="eyebrow">{E(s["eyebrow"])}</p>'
            f'<h1 class="h1">{E(s["h1"])}</h1><p class="slogan">{E(s["slogan"])}</p>'
            f'<p class="tag">{E(s["tag"])}</p>{btns(lang, s["ctas"])}</div>'
            f'<div class="hero-meta">{s["meta"]}</div><span class="scroll" aria-hidden="true"></span></section>')


def r_phero(lang, s, ui, ctx):
    crumbs = f'<nav class="crumbs" aria-label="breadcrumb"><a href="{url(lang, "home")}">EcoPark Africa</a><span>/</span><span>{E(ctx["nav"])}</span></nav>'
    lead = f'<p class="lead">{E(s["lead"])}</p>' if s.get("lead") else ""
    small = " small" if s.get("small") else ""
    note = f'<span class="hero-note">{E(ui["impression"])}</span>' if s.get("impression") else ""
    return (f'<section class="phero{small}">{hero_bg(s.get("img", "hero-" + ctx["key"]), s.get("alt", ""))}'
            f'<div class="wrap">{crumbs}<h1 class="h1">{s["h1"]}</h1>{lead}</div>{note}</section>')


def r_split(lang, s, ui, ctx):
    paras = s.get("body", [])
    body = "".join(f'<p{" class=\"first\"" if i == 0 and s.get("first", True) else ""}>{rich(lang, p)}</p>' for i, p in enumerate(paras))
    if s.get("list"):
        body += '<ul class="side-list">' + "".join(f'<li>{art.icon("check")}<span>{rich(lang, x)}</span></li>' for x in s["list"]) + "</ul>"
    if s.get("ctas"):
        body += btns(lang, s["ctas"], dark=s.get("tone") == "dark")
    if s.get("logo"):
        media = f'<div class="split-logo"><img src="/assets/tsolepou-foundation-logo.png" alt="Tsolepou Foundation" width="720" height="193" loading="lazy"></div>'
    else:
        media = slot(s.get("img"), s.get("alt", ""), s.get("ico"), ui[s["badge"]] if s.get("badge") else (ui["concept"] if s.get("concept") else None))
    eb = f'<span class="eyebrow">{E(s["eyebrow"])}</span>' if s.get("eyebrow") else ""
    anchor = f' id="{s["id"]}"' if s.get("id") else ""
    return (f'<section class="{sec_class(s)}"{anchor}><div class="wrap"><div class="split{" rev" if s.get("rev") else ""}">'
            f'<div class="split-media{" wide" if s.get("wide") else ""} rv">{media}</div>'
            f'<div class="split-text rv">{eb}<h2 class="h2">{s["h2"]}</h2>{body}</div></div></div></section>')


def r_cards(lang, s, ui, ctx):
    items = []
    for i, it in enumerate(s["items"]):
        m = ""
        if it.get("img") or s.get("images"):
            m = slot(it.get("img") or f'{ctx["key"]}-{i + 1}', it["h"], it.get("ico"), ui["concept"] if (it.get("concept") or s.get("concept")) else None)
        ico = f'<span class="card-ico">{art.icon(it["ico"])}</span>' if it.get("ico") and not m else ""
        num = f'<span class="num">{i + 1:02d}</span>' if s.get("numbered") else ""
        link = f'<a class="link" href="{E(href(lang, it["href"]))}">{E(it.get("go", ui["discover"]))}{art.icon("arrow")}</a>' if it.get("href") else ""
        hl = " hl" if it.get("hl") else ""
        items.append(f'<article class="card rv{hl}">{m}<div class="card-body">{ico}{num}<h3>{E(it["h"])}</h3><p>{rich(lang, it["p"])}</p>{link}</div></article>')
    cls = " pillars" if s.get("pillars") else ""
    anchor = f' id="{s["id"]}"' if s.get("id") else ""
    return (f'<section class="{sec_class(s)}"{anchor}><div class="wrap">{head(s, s.get("center", False))}'
            f'<div class="cards{cls}" style="--cols:{s.get("cols", 3)}">{"".join(items)}</div></div></section>')


def r_checks(lang, s, ui, ctx):
    lis = "".join(f'<li>{art.icon("leaf")}<span>{rich(lang, x)}</span></li>' for x in s["items"])
    anchor = f' id="{s["id"]}"' if s.get("id") else ""
    return (f'<section class="{sec_class(s)}"{anchor}><div class="wrap">{head(s)}'
            f'<ul class="checks rv" style="--cols:{s.get("cols", 3)}">{lis}</ul></div></section>')


def r_tiles(lang, s, ui, ctx):
    tiles = []
    for i, it in enumerate(s["items"]):
        tiles.append(f'<a class="tile rv" href="{E(href(lang, it["href"]))}">{slot(it["img"], it["h"], None, ui["concept"] if it.get("concept") else None)}'
                     f'<div class="tile-body"><span class="num">{i + 1:02d}</span><h3>{E(it["h"])}</h3><p>{E(it["p"])}</p>'
                     f'<span class="go">{E(ui["discover"])}{art.icon("arrow")}</span></div></a>')
    return f'<section class="{sec_class(s)}"><div class="wrap">{head(s)}<div class="tiles">{"".join(tiles)}</div></div></section>'


def r_statement(lang, s, ui, ctx):
    sub = f'<p>{rich(lang, s["sub"])}</p>' if s.get("sub") else ""
    cta = btns(lang, s["ctas"], dark=s.get("tone") == "dark") if s.get("ctas") else ""
    if cta:
        cta = f'<div style="display:flex;justify-content:center;margin-top:34px">{cta}</div>'
    return (f'<section class="{sec_class(s)}"><div class="wrap"><div class="statement rv">{art.emblem()}'
            f'<blockquote>{E(s["text"])}</blockquote>{sub}{cta}</div></div></section>')


def r_notice(lang, s, ui, ctx):
    ps = "".join(f"<p>{rich(lang, p)}</p>" for p in s["body"])
    return (f'<section class="{sec_class(s)}"><div class="wrap"><aside class="notice rv">{art.icon(s.get("ico", "alert"))}'
            f'<div><h3>{E(s["h"])}</h3>{ps}</div></aside></div></section>')


def r_band(lang, s, ui, ctx):
    return (f'<section class="band">{hero_bg(s.get("img", "band"), "")}<div class="wrap rv">'
            f'<span class="eyebrow">{E(s.get("eyebrow", ""))}</span><h2 class="h2">{s["h2"]}</h2>'
            f'<p>{E(s["p"])}</p>{btns(lang, s["ctas"])}</div></section>')


def r_fband(lang, s, ui, ctx):
    return (f'<section class="{sec_class(s)}"><div class="wrap"><div class="fband rv">'
            f'<img src="/assets/tsolepou-foundation-logo.png" alt="Tsolepou Foundation" width="720" height="193" loading="lazy">'
            f'<div><h3>{E(s["h"])}</h3><p>{E(s["p"])}</p></div>'
            f'<a class="btn btn-line" href="{FOUNDATION}" target="_blank" rel="noopener">tsolepoufoundation.org{art.icon("arrow")}</a>'
            f'</div></div></section>')


def r_map(lang, s, ui, ctx):
    # Central Cameroon. Replace bbox with the exact site once confirmed.
    src = "https://www.openstreetmap.org/export/embed.html?bbox=9.5%2C2.6%2C14.5%2C5.6&amp;layer=mapnik"
    return (f'<section class="{sec_class(s)}"><div class="wrap">{head(s)}'
            f'<div class="map rv"><iframe src="{src}" title="{E(s["title"])}" loading="lazy"></iframe></div>'
            f'<p class="map-note">{E(s["note"])}</p></div></section>')


def r_catalogue(lang, s, ui, ctx):
    c = ui["cat"]
    fields = "".join(f"<span>{E(f)}</span>" for f in c["profile_fields"])
    return (f'<section class="{sec_class(s)}" id="catalogue"><div class="wrap">{head(s)}'
            f'<div data-catalogue="{s["kind"]}"><div class="cat-tools"><label class="cat-search">{art.icon("search")}'
            f'<span class="hp">{E(c["search"])}</span><input type="search" placeholder="{E(c["search"])}"></label>'
            f'<select aria-label="{E(c["filter"])}"><option value="">{E(c["all"])}</option></select></div>'
            f'<div class="cat-grid"></div>'
            f'<div class="empty" hidden>{art.emblem()}<h3>{E(c["empty_h"])}</h3><p>{E(s["empty"])}</p>'
            f'<div class="fields">{fields}</div></div><dialog class="profile"></dialog></div></div></section>')


def r_journal(lang, s, ui, ctx):
    lim = f' data-limit="{s["limit"]}"' if s.get("limit") else ""
    more = btns(lang, [(ui["journal_all"], "@journal", "line")], dark=False) if s.get("limit") else ""
    if more:
        more = f'<div style="margin-top:36px">{more}</div>'
    return (f'<section class="{sec_class(s)}"><div class="wrap">{head(s)}'
            f'<div class="journal" data-journal{lim}></div>{more}</div></section>')


def r_gallery(lang, s, ui, ctx):
    cats = ui["gallery_cats"]
    tabs = f'<button type="button" data-c="" aria-pressed="true">{E(ui["all"])}</button>' + "".join(
        f'<button type="button" data-c="{k}" aria-pressed="false">{E(v)}</button>' for k, v in cats)
    prev = "".join(f'<figure class="rv">{slot("gallery-" + k, v, None, ui["concept"] if k == "accommodation" else None)}<figcaption>{E(v)}</figcaption></figure>' for k, v in cats)
    return (f'<section class="{sec_class(s)}"><div class="wrap">{head(s)}<div data-gallery>'
            f'<div class="g-tabs" hidden>{tabs}</div><div class="g-grid" hidden></div>'
            f'<div class="g-cats">{prev}</div></div></div></section>')


FORM_SPECS = {
    # field: (type, required, full-width)
    "interest": ["name", "email", "country", "phone", "interests", "period", "group", "message"],
    "partnership": ["org", "name", "role", "email", "country", "ptype", "areas", "message"],
    "research": ["org", "name", "role", "email", "country", "field", "programmes", "message"],
    "contact": ["name", "email", "subject", "message"],
}
REQUIRED = {"name", "email", "org", "message", "ptype"}


def field(lang, f, name, ui):
    L = ui["f"]
    req = name in REQUIRED and not (f == "contact" and name == "org")
    opt = "" if req else f' <span class="opt">({E(L["optional"])})</span>'
    r = " required" if req else ""
    if name in ("interests", "areas", "programmes"):
        opts = "".join(f'<label><input type="checkbox" name="{name}" value="{E(o)}">{E(o)}</label>' for o in L[name + "_opts"])
        return f'<fieldset class="field full"><legend>{E(L[name])}{opt}</legend><div class="opts">{opts}</div></fieldset>'
    if name in ("ptype", "group", "period"):
        opts = "".join(f'<option>{E(o)}</option>' for o in L[name + "_opts"])
        return (f'<div class="field"><label for="{f}-{name}">{E(L[name])}{opt}</label>'
                f'<select id="{f}-{name}" name="{name}"{r}><option value="">{E(L["choose"])}</option>{opts}</select></div>')
    if name == "message":
        return f'<div class="field full"><label for="{f}-{name}">{E(L["message"])}{opt}</label><textarea id="{f}-{name}" name="message"{r}></textarea></div>'
    typ = {"email": "email", "phone": "tel"}.get(name, "text")
    ac = {"name": "name", "email": "email", "country": "country-name", "phone": "tel", "org": "organization", "role": "organization-title"}.get(name, "off")
    full = " full" if name in ("subject",) else ""
    return (f'<div class="field{full}"><label for="{f}-{name}">{E(L[name])}{opt}</label>'
            f'<input id="{f}-{name}" name="{name}" type="{typ}" autocomplete="{ac}"{r}></div>')


def form_html(lang, kind, ui):
    L = ui["f"]
    fields = "".join(field(lang, kind, n, ui) for n in FORM_SPECS[kind])
    consent = L["consent"].replace("{privacy}", f'<a href="{url(lang, "privacy")}">{E(L["privacy_link"])}</a>')
    return (f'<form class="form rv" name="{kind}" method="POST" action="{url(lang, "thank-you")}" data-netlify="true" netlify-honeypot="website">'
            f'<input type="hidden" name="form-name" value="{kind}"><input type="hidden" name="language" value="{lang}">'
            f'<p class="hp"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></p>'
            f'{fields}<label class="consent full"><input type="checkbox" name="consent" value="yes" required><span>{consent}</span></label>'
            f'<button class="btn btn-dark full" type="submit">{E(L["submit_" + kind])}{art.icon("arrow")}</button>'
            f'<p class="form-note full">{E(L["note"])}</p></form>')


def r_form(lang, s, ui, ctx):
    side = "".join(f"<p>{rich(lang, p)}</p>" for p in s.get("body", []))
    if s.get("list"):
        side += '<ul class="side-list">' + "".join(f'<li>{art.icon("check")}<span>{rich(lang, x)}</span></li>' for x in s["list"]) + "</ul>"
    eb = f'<span class="eyebrow">{E(s["eyebrow"])}</span>' if s.get("eyebrow") else ""
    anchor = f' id="{s["id"]}"' if s.get("id") else ' id="form"'
    return (f'<section class="{sec_class(s)}"{anchor}><div class="wrap"><div class="form-wrap">'
            f'<div class="rv">{eb}<h2 class="h2" style="margin-bottom:24px">{s["h2"]}</h2>{side}</div>'
            f'{form_html(lang, s["kind"], ui)}</div></div></section>')


def r_legal(lang, s, ui, ctx):
    out = []
    for h, paras in s["blocks"]:
        out.append(f"<h2>{E(h)}</h2>")
        for p in paras:
            if isinstance(p, list):
                out.append("<ul>" + "".join(f"<li>{rich(lang, x)}</li>" for x in p) + "</ul>")
            else:
                out.append(f"<p>{rich(lang, p)}</p>")
    return f'<section class="sec"><div class="wrap"><div class="legal">{"".join(out)}</div></div></section>'


def r_timeline(lang, s, ui, ctx):
    rows = "".join(f'<li class="rv"><span class="tl-time">{E(t)}</span><div><h3>{E(h)}</h3><p>{rich(lang, p)}</p></div></li>' for t, h, p in s["items"])
    return f'<section class="{sec_class(s)}"><div class="wrap">{head(s)}<ol class="timeline">{rows}</ol></div></section>'


def r_figure(lang, s, ui, ctx):
    src = photo(f'{s["img"]}-{lang}') or photo(f'{s["img"]}-fr')
    cap = f'<figcaption>{E(s["caption"])}</figcaption>' if s.get("caption") else ""
    anchor = f' id="{s["id"]}"' if s.get("id") else ""
    return (f'<section class="{sec_class(s)}"{anchor}><div class="wrap">{head(s)}<figure class="bigfig rv">'
            f'<a href="{src}" target="_blank" rel="noopener"><img src="{src}" alt="{E(s.get("alt", ""))}" decoding="async"></a>'
            f'{cap}</figure>{fig_text(lang, s)}</div></section>')


def fig_text(lang, s):
    if not s.get("body"):
        return ""
    h = f'<h2 class="h2">{s["h2b"]}</h2>' if s.get("h2b") else ""
    ps = "".join(f'<p{" class=\"first\"" if i == 0 else ""}>{rich(lang, x)}</p>' for i, x in enumerate(s["body"]))
    return f'<div class="fig-text split-text rv">{h}{ps}</div>'


RENDER = {"figure": r_figure, "timeline": r_timeline, "hero": r_hero, "phero": r_phero, "split": r_split, "cards": r_cards, "checks": r_checks,
          "tiles": r_tiles, "statement": r_statement, "notice": r_notice, "band": r_band, "fband": r_fband,
          "map": r_map, "catalogue": r_catalogue, "journal": r_journal, "gallery": r_gallery,
          "form": r_form, "legal": r_legal}


# ---------- chrome ----------
def brand(ui, tag="a", lang="en"):
    return (f'<a class="brand" href="{url(lang, "home")}" aria-label="EcoPark Africa — {E(ui["nav"]["home"])}">'
            f'{art.emblem()}<span><b>EcoPark Africa</b></span></a>')


def langs(lang, key, ui):
    return "".join(f'<a href="{url(l, key)}" hreflang="{l}" lang="{l}"{" aria-current=\"true\"" if l == lang else ""} '
                   f'title="{E(ui["lang_names"][l])}">{l.upper()}</a>' for l in LANGS)


def header(lang, key, ui):
    quick = "".join(f'<a href="{url(lang, k)}"{" aria-current=\"page\"" if k == key else ""}>{E(ui["nav"][k])}</a>' for k in QUICK)
    items = "".join(f'<li><a href="{url(lang, k)}"{" aria-current=\"page\"" if k == key else ""}>{E(ui["nav"][k])}</a></li>' for k in MENU)
    return (f'<a class="skip" href="#main">{E(ui["skip"])}</a>'
            f'<header class="hdr"><div class="wrap">{brand(ui, lang=lang)}<nav class="quick" aria-label="{E(ui["main_nav"])}">{quick}</nav>'
            f'<nav class="langs" aria-label="{E(ui["language"])}">{langs(lang, key, ui)}</nav>'
            f'<a class="btn btn-gold" href="{url(lang, "register-interest")}">{E(ui["register"])}</a>'
            f'<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu"><i></i><span>{E(ui["menu"])}</span></button></div></header>'
            f'<div class="menu" id="menu" aria-hidden="true" role="dialog" aria-modal="true" aria-label="{E(ui["menu"])}">'
            f'<div class="menu-top">{brand(ui, lang=lang)}<button class="menu-close" type="button" aria-label="{E(ui["close"])}">&times;</button></div>'
            f'<div class="menu-body"><nav class="menu-nav" aria-label="{E(ui["main_nav"])}"><ol>{items}</ol></nav>'
            f'<div class="menu-side"><div><h4>{E(ui["status_h"])}</h4><p>{E(ui["status_p"])}</p></div>'
            f'<div><a class="btn btn-gold" href="{url(lang, "register-interest")}">{E(ui["register"])}{art.icon("arrow")}</a></div>'
            f'<div><h4>{E(ui["language"])}</h4><nav class="langs">{langs(lang, key, ui)}</nav></div>'
            f'<div><h4>{E(ui["brand_sub"])}</h4><p><a href="{FOUNDATION}" target="_blank" rel="noopener">www.tsolepoufoundation.org</a></p></div>'
            f'<div><a class="btn btn-line team-login" href="/manage/" rel="nofollow">{E({"en": "Admin login", "fr": "Connexion admin", "es": "Acceso admin"}[lang])}{art.icon("arrow")}</a></div>'
            f'</div></div></div>')


def footer(lang, key, ui):
    col1 = ["about", "wellness", "stay", "experiences", "medicinal-plants", "conservation", "research-education"]
    col2 = ["central-africa", "gallery", "journal", "foundation", "agriculture", "partnerships", "contact"]
    li = lambda ks: "".join(f'<li><a href="{url(lang, k)}">{E(ui["nav"][k])}</a></li>' for k in ks)
    social = ""
    if SOCIAL:
        social = '<div class="social">' + "".join(f'<a href="{u}" target="_blank" rel="noopener" aria-label="{E(n)}">{E(a)}</a>' for n, a, u in SOCIAL) + "</div>"
    nl = ui["newsletter"]
    return (f'<footer class="ftr"><div class="wrap"><div class="ftr-top">'
            f'<div>{brand(ui, lang=lang)}<p class="slogan">{E(ui["slogan"])}</p><p>{E(ui["footer_about"])}</p>{social}</div>'
            f'<div><h4>{E(ui["footer_explore"])}</h4><ul>{li(col1)}</ul></div>'
            f'<div><h4>{E(ui["footer_project"])}</h4><ul>{li(col2)}</ul></div>'
            f'<div><h4>{E(nl["h"])}</h4><p>{E(nl["p"])}</p>'
            f'<form class="nl" name="newsletter" method="POST" action="{url(lang, "thank-you")}" data-netlify="true" netlify-honeypot="website">'
            f'<input type="hidden" name="form-name" value="newsletter"><input type="hidden" name="language" value="{lang}">'
            f'<p class="hp"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></p>'
            f'<label class="hp" for="nl-email">{E(nl["ph"])}</label><input id="nl-email" type="email" name="email" placeholder="{E(nl["ph"])}" required autocomplete="email">'
            f'<button type="submit">{E(nl["btn"])}{art.icon("arrow")}</button></form>'
            f'<p class="form-note" style="color:rgba(247,245,237,.5);margin-top:12px">{rich(lang, nl["note"])}</p></div></div>'
            f'<div class="ftr-found"><a href="{FOUNDATION}" target="_blank" rel="noopener"><img src="/assets/tsolepou-foundation-logo-white.png" alt="Tsolepou Foundation" width="720" height="193" loading="lazy"></a>'
            f'<p>{E(ui["footer_statement"])}<br>{E(ui["footer_found_site"])}: <a href="{FOUNDATION}" target="_blank" rel="noopener">www.tsolepoufoundation.org</a> · '
            f'{E(ui["footer_proj_site"])}: <a href="{url(lang, "home")}">www.ecoparkafrica.com</a></p></div>'
            f'<div class="ftr-bot"><span>© {date.today().year} EcoPark Africa · {E(ui["brand_sub"])}</span>'
            f'<span class="motto">{E(ui["motto"])}</span>'
            f'<nav><a href="{url(lang, "legal")}">{E(ui["nav"]["legal"])}</a><a href="{url(lang, "privacy")}">{E(ui["nav"]["privacy"])}</a><a href="/manage/" rel="nofollow">{E({"en": "Admin login", "fr": "Connexion admin", "es": "Acceso admin"}[lang])}</a>'
            f'<a href="{url(lang, "contact")}">{E(ui["nav"]["contact"])}</a></nav></div></div></footer>')


def page(lang, key, pg, ui, body_override=None):
    nav = ui["nav"].get(key, "")
    ctx = {"key": key, "nav": nav}
    body = body_override or "".join(RENDER[s["t"]](lang, s, ui, ctx) for s in pg["sections"])
    canon = DOMAIN + url(lang, key)
    alts = "".join(f'<link rel="alternate" hreflang="{l}" href="{DOMAIN}{url(l, key)}">' for l in LANGS)
    alts += f'<link rel="alternate" hreflang="x-default" href="{DOMAIN}{url("en", key)}">'
    title = pg["title"]
    robots = '<meta name="robots" content="noindex">' if key in NOINDEX else ""
    jsui = json.dumps({"lang": lang, "t": ui["js"]}, ensure_ascii=False)
    og_img = DOMAIN + (photo("og-image") or "/assets/og-image.png")
    ld = ""
    if key == "home":
        ld = json.dumps({"@context": "https://schema.org", "@type": "Organization", "name": "EcoPark Africa",
                         "url": DOMAIN + "/", "logo": DOMAIN + "/assets/logo-emblem.png", "slogan": ui["slogan"],
                         "parentOrganization": {"@type": "Organization", "name": "Tsolepou Foundation", "url": FOUNDATION}},
                        ensure_ascii=False)
        ld = f'<script type="application/ld+json">{ld}</script>'
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(title)}</title>
<meta name="description" content="{E(pg["desc"])}">
{robots}<link rel="canonical" href="{canon}">{alts}
<meta property="og:type" content="website"><meta property="og:site_name" content="EcoPark Africa">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(pg["desc"])}">
<meta property="og:url" content="{canon}"><meta property="og:locale" content="{LOCALE[lang]}"><meta property="og:image" content="{og_img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#103B28">
<link rel="icon" href="/assets/favicon.svg?v={ctx_version()}" type="image/svg+xml"><link rel="icon" href="/assets/favicon.png?v={ctx_version()}" type="image/png">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png?v={ctx_version()}">
<link rel="preload" href="/assets/fonts/cormorant-garamond-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/manrope-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v={ctx_version()}">
{ld}
</head>
<body>
{header(lang, key, ui)}
<main id="main">
{body}
</main>
{footer(lang, key, ui)}
<script>window.EP={jsui};</script>
<script src="/assets/site.js?v={ctx_version()}" defer></script>
</body>
</html>
"""


_V = None


def ctx_version():
    global _V
    if _V is None:
        h = hashlib.md5()
        for f in ("site.css", "site.js", "art.py"):
            h.update(open(os.path.join(SRC, f), "rb").read())
        _V = h.hexdigest()[:8]
    return _V


def special(lang, ui, kind):
    s = ui[kind]
    emb = art.emblem()
    links = btns(lang, s["ctas"])
    return (f'<section class="center-page">{hero_bg("band", "")}<div>{emb}<h1>{E(s["h"])}</h1>'
            f'<p>{E(s["p"])}</p>{links}</div></section>')


def write(path, text):
    full = os.path.join(OUT, path.lstrip("/"))
    if full.endswith("/"):
        full += "index.html"
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as fh:
        fh.write(text)


def main():
    os.makedirs(os.path.join(OUT, "assets"), exist_ok=True)
    shutil.copy(os.path.join(SRC, "site.css"), os.path.join(OUT, "assets", "site.css"))
    shutil.copy(os.path.join(SRC, "site.js"), os.path.join(OUT, "assets", "site.js"))
    # private project dashboard (static app; data in Supabase behind login)
    shutil.rmtree(os.path.join(OUT, "manage"), ignore_errors=True)
    shutil.copytree(os.path.join(SRC, "manage"), os.path.join(OUT, "manage"))
    with open(os.path.join(OUT, "assets", "forest.svg"), "w") as fh:
        fh.write(art.forest_svg())
    with open(os.path.join(OUT, "assets", "favicon.svg"), "w") as fh:
        fh.write(art.favicon_svg())
    with open(os.path.join(OUT, "assets", "logo-emblem.svg"), "w") as fh:
        fh.write(art.logo_emblem_svg())
    try:
        import cairosvg
        cairosvg.svg2png(bytestring=art.favicon_svg().encode(), write_to=os.path.join(OUT, "assets", "favicon.png"), output_width=256)
        cairosvg.svg2png(bytestring=art.logo_emblem_svg().encode(), write_to=os.path.join(OUT, "assets", "logo-emblem.png"), output_width=1024)
        cairosvg.svg2png(bytestring=art.logo_emblem_svg().encode(), write_to=os.path.join(OUT, "assets", "apple-touch-icon.png"), output_width=180)
        from PIL import Image
        Image.open(os.path.join(OUT, "assets", "favicon.png")).save(os.path.join(OUT, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
        if not os.path.exists(os.path.join(OUT, "assets", "og-image.png")):
            cairosvg.svg2png(bytestring=art.forest_svg().encode(), write_to=os.path.join(OUT, "assets", "og-image.png"), output_width=1200, output_height=630)
    except ImportError:
        pass
    for d in ("plants", "wildlife", "journal", "gallery"):
        p = os.path.join(OUT, "data", f"{d}.json")
        if not os.path.exists(p):
            os.makedirs(os.path.dirname(p), exist_ok=True)
            with open(p, "w") as fh:
                fh.write("[]\n")

    sitemap = []
    for lang in LANGS:
        c = load(lang)
        ui, pages = c.UI, c.PAGES
        missing = [k for k in SLUGS if k not in pages]
        assert not missing, f"{lang}: missing pages {missing}"
        for key in SLUGS:
            pg = pages[key]
            body = special(lang, ui, "thanks") if key == "thank-you" else None
            write(url(lang, key), page(lang, key, pg, ui, body))
            if key not in NOINDEX:
                sitemap.append((key, lang))
        nf = {"title": ui["notfound"]["h"] + " | EcoPark Africa", "desc": ui["notfound"]["p"]}
        write(("" if lang == "en" else f"/{lang}") + "/404.html", page(lang, "home", nf, ui, special(lang, ui, "notfound")).replace('<meta name="description"', '<meta name="robots" content="noindex"><meta name="description"', 1))

    today = date.today().isoformat()
    urls = []
    for key in dict.fromkeys(k for k, _ in sitemap):
        for lang in LANGS:
            alts = "".join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{DOMAIN}{url(l, key)}"/>' for l in LANGS)
            urls.append(f"<url><loc>{DOMAIN}{url(lang, key)}</loc><lastmod>{today}</lastmod>{alts}</url>")
    write("/sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
          'xmlns:xhtml="http://www.w3.org/1999/xhtml">' + "".join(urls) + "</urlset>\n")
    write("/robots.txt", f"User-agent: *\nAllow: /\nDisallow: /manage/\nSitemap: {DOMAIN}/sitemap.xml\n")
    write("/_redirects", "/forest-retreat/*  /stay/  301\n/fr/forest-retreat/*  /fr/stay/  301\n/es/forest-retreat/*  /es/stay/  301\n/fish-farm/*  /sustainable-agriculture/  301\n/fr/fish-farm/*  /fr/sustainable-agriculture/  301\n/es/fish-farm/*  /es/sustainable-agriculture/  301\n/fr/*  /fr/404.html  404\n/es/*  /es/404.html  404\n")
    print(f"built {len(sitemap)} indexable pages in {len(LANGS)} languages")


if __name__ == "__main__":
    main()
