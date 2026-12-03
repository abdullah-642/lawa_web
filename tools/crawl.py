# -*- coding: utf-8 -*-
"""Crawl every internal link on every migrated route and record what it answers."""
import io, os, re, json, urllib.request, urllib.error
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "http://localhost:3111"
pages = json.load(io.open(os.path.join(ROOT, "web", "content", "pages.json"), encoding="utf-8"))

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None

plain = urllib.request.build_opener()
noredir = urllib.request.build_opener(NoRedirect)

cache = {}
def status(path, follow=False):
    key = (path, follow)
    if key in cache:
        return cache[key]
    op = plain if follow else noredir
    try:
        r = op.open(urllib.request.Request(BASE + path, method="HEAD",
                    headers={"User-Agent": "liwa-link-check"}), timeout=30)
        out = (r.status, r.headers.get("Location", ""))
    except urllib.error.HTTPError as e:
        out = (e.code, e.headers.get("Location", "") if e.headers else "")
    except Exception as e:
        out = (0, str(e))
    cache[key] = out
    return out

routes = []
for p in pages:
    r = p["route"] or "/"
    if p["path"] == "index.html": r = "/"
    elif p["path"] == "blog.html": r = "/blog"
    routes.append(r)
routes.append("/en")

links = defaultdict(set)
for r in routes:
    try:
        body = plain.open(urllib.request.Request(BASE + r,
               headers={"User-Agent": "liwa-link-check"}), timeout=30).read().decode("utf-8", "replace")
    except Exception as e:
        links["__fetch_failed__"].add(r)
        continue
    # the flight payload carries escaped href="..." inside <script>, which the
    # naive match reads as a link; strip scripts before looking for anchors
    markup = re.sub(r'<script[^>]*>.*?</script>', '', body, flags=re.S | re.I)
    for href in re.findall(r'href="([^"]+)"', markup):
        if href.startswith(("http", "mailto:", "tel:", "#", "data:")):
            continue
        if href.startswith("/_next/"):
            continue
        links[href.split("#")[0]].add(r)

bad, redirs = [], []
for href, where in sorted(links.items()):
    if href == "__fetch_failed__" or not href:
        continue
    st, loc = status(href)
    if st in (301, 308):
        redirs.append((href, loc, len(where)))
    elif st != 200:
        bad.append((href, st, sorted(where)[:3]))

out = []
out.append("routes crawled: %d" % len(routes))
out.append("distinct internal links: %d" % len(links))
out.append("links not answering 200: %d" % len(bad))
for b in bad[:40]:
    out.append("  %s  ->  %s   (on %s)" % (b[0], b[1], ", ".join(b[2])))
out.append("")
out.append("internal links that still redirect: %d" % len(redirs))
for r in redirs[:40]:
    out.append("  %s  ->  %s   (%d pages)" % r)

io.open(os.path.join(ROOT, "web", "content", "links.txt"), "w", encoding="utf-8").write("\n".join(out))
print("\n".join(l for l in out if not l.startswith("  ")))
