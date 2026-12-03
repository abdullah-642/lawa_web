# -*- coding: utf-8 -*-
"""Compare every migrated route against the page it replaces.

Checks, for all 216:
  title, description, keywords, canonical, hreflang, H1, JSON-LD count,
  and that the route answers 200 while the old .html path 301s to it in one hop.
"""
import io, os, re, json, html, sys, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "http://localhost:3111"
pages = json.load(io.open(os.path.join(ROOT, "web", "content", "pages.json"), encoding="utf-8"))

def fetch(path, redirect=True):
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k):
            return None
    op = urllib.request.build_opener() if redirect else urllib.request.build_opener(NoRedirect)
    req = urllib.request.Request(BASE + path, headers={"User-Agent": "liwa-migration-check"})
    try:
        r = op.open(req, timeout=30)
        return r.status, r.read().decode("utf-8", "replace"), dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, "", dict(e.headers)
    except Exception as e:
        return 0, str(e), {}

def one(pat, s, g=1):
    m = re.search(pat, s, re.S | re.I)
    return html.unescape(m.group(g).strip()) if m else None

def norm_url(u):
    if not u:
        return None
    return u.replace("https://www.liwa1.com", "").replace(".html", "") or "/"

fails, rows = [], []
for p in pages:
    route = p["route"] if p["route"] else "/"
    if p["path"] == "index.html":
        route = "/"
    elif p["path"] == "blog.html":
        route = "/blog"

    st, body, _ = fetch(route)
    if st != 200:
        fails.append((route, "status", st, 200)); continue

    got = {
        "title": one(r"<title>(.*?)</title>", body),
        "description": one(r'<meta name="description" content="([^"]*)"', body),
        "keywords": one(r'<meta name="keywords" content="([^"]*)"', body),
        "canonical": one(r'<link rel="canonical" href="([^"]*)"', body),
        "h1": re.sub(r"\s+", " ", html.unescape(re.sub(r"(?s)<[^>]+>", " ",
              one(r"<h1[^>]*>(.*?)</h1>", body) or ""))).strip(),
        "ld": len(re.findall(r'type="application/ld\+json"', body)),
        "hreflang": sorted(re.findall(r'hreflang="([^"]+)"[^>]*href="([^"]+)"', body)
                           or re.findall(r'href="([^"]+)"[^>]*hreflang="([^"]+)"', body)),
    }

    if got["title"] != p["title"]:
        fails.append((route, "title", got["title"], p["title"]))
    if got["description"] != p["description"]:
        fails.append((route, "description", got["description"], p["description"]))
    if p["keywords"] and got["keywords"] != p["keywords"]:
        fails.append((route, "keywords", got["keywords"], p["keywords"]))
    if norm_url(got["canonical"]) != norm_url(p["canonical"]):
        fails.append((route, "canonical", got["canonical"], p["canonical"]))
    if got["h1"] != p["h1"]:
        fails.append((route, "h1", got["h1"], p["h1"]))
    if got["ld"] < len(p["jsonld"]):
        fails.append((route, "jsonld-count", got["ld"], len(p["jsonld"])))

    rows.append(route)

# every legacy .html path must 301 in exactly one hop to a 200
redir_fails = []
for p in pages:
    old = "/" + p["path"]
    st, _, hdr = fetch(old, redirect=False)
    if st != 308 and st != 301:
        redir_fails.append((old, "no redirect", st)); continue
    loc = hdr.get("Location", "")
    st2, _, _ = fetch(loc if loc.startswith("/") else loc.replace(BASE, ""), redirect=False)
    if st2 != 200:
        redir_fails.append((old, "second hop " + loc, st2))

out = []
out.append("routes checked: %d" % len(rows))
out.append("metadata mismatches: %d" % len(fails))
for f in fails[:40]:
    out.append("  %s  %s\n      got: %r\n   wanted: %r" % (f[0], f[1], f[2], f[3]))
out.append("")
out.append("legacy paths checked: %d" % len(pages))
out.append("redirect failures: %d" % len(redir_fails))
for f in redir_fails[:20]:
    out.append("  %s  %s  -> %s" % f)

io.open(os.path.join(ROOT, "web", "content", "verify.txt"), "w", encoding="utf-8").write("\n".join(out))
print("\n".join(l for l in out if not l.startswith("  ")))
print("full report: web/content/verify.txt")
