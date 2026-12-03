# -*- coding: utf-8 -*-
"""Extract every live page into structured JSON.

Nothing here rewrites content. Each field is lifted verbatim from the file
on disk so the migration can be diffed against the original, title by title.
"""
import io, os, re, json, html, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def rd(p):
    return io.open(os.path.join(ROOT, p), encoding="utf-8").read()

def one(pat, s, g=1, flags=re.S | re.I):
    m = re.search(pat, s, flags)
    return m.group(g).strip() if m else None

def meta(name, s):
    return one(r'<meta\s+name="%s"\s+content="([^"]*)"' % name, s)

def prop(name, s):
    return one(r'<meta\s+property="%s"\s+content="([^"]*)"' % name, s)

def links(rel, s, extra=""):
    return re.findall(r'<link\s+rel="%s"%s[^>]*href="([^"]*)"' % (rel, extra), s, re.I)

def strip(x):
    x = re.sub(r"(?s)<[^>]+>", " ", x)
    return re.sub(r"\s+", " ", html.unescape(x)).strip()

def inner(x):
    """keep inline markup, drop block attributes we re-add in the template"""
    return re.sub(r"\s+", " ", x).strip()

def extract(path):
    s = rd(path)
    head = one(r"<head.*?</head>", s, 0) or ""
    main = one(r"<main.*?</main>", s, 0) or ""

    d = {
        "path": path.replace(os.sep, "/"),
        "route": "/" + path.replace(os.sep, "/")[:-5].replace("index", "").rstrip("/"),
        "title": html.unescape(one(r"<title>(.*?)</title>", head) or ""),
        "description": html.unescape(meta("description", head) or ""),
        "keywords": html.unescape(meta("keywords", head) or ""),
        "canonical": (links("canonical", head) or [None])[0],
        "robots": meta("robots", head),
        "og": {k: html.unescape(prop("og:" + k, head) or "") for k in
               ("type", "title", "description", "url", "image", "locale")},
        "twitter": {k: html.unescape(meta("twitter:" + k, head) or "") for k in
                    ("card", "title", "description", "image")},
        "hreflang": re.findall(
            r'<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"', head, re.I),
        "jsonld": [m.strip() for m in re.findall(
            r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>', head + s, re.S)],
        "h1": strip(one(r"<h1[^>]*>(.*?)</h1>", main) or ""),
        "h2": [strip(x) for x in re.findall(r"<h2[^>]*>(.*?)</h2>", main, re.S)],
        "h3": [strip(x) for x in re.findall(r"<h3[^>]*>(.*?)</h3>", main, re.S)],
        "words": len(strip(main).split()),
    }
    return d

def walk():
    out = []
    for d in (".", "services", "blog", "en/services"):
        base = os.path.join(ROOT, d) if d != "." else ROOT
        for f in sorted(os.listdir(base)):
            if not f.endswith(".html"):
                continue
            if f.startswith("googlef"):
                continue                      # the verification file stays put
            rel = f if d == "." else os.path.join(d, f)
            out.append(extract(rel))
    return out

if __name__ == "__main__":
    pages = walk()
    dst = os.path.join(ROOT, "web", "content", "pages.json")
    io.open(dst, "w", encoding="utf-8").write(
        json.dumps(pages, ensure_ascii=False, indent=1))
    print("pages extracted:", len(pages))
    kinds = {}
    for p in pages:
        k = p["path"].split("/")[0] if "/" in p["path"] else "root"
        kinds[k] = kinds.get(k, 0) + 1
    print(kinds)
    missing = [p["path"] for p in pages if not p["title"] or not p["canonical"] or not p["h1"]]
    print("pages missing title/canonical/h1:", len(missing), missing[:5])
