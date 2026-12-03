# -*- coding: utf-8 -*-
"""Carry the published sitemap across: the same URLs, the same lastmod,
changefreq and priority for every one, with ".html" dropped and the English
alternate pointed at /en, which is where English now lives."""
import io, os, re, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

entries = []
for f in ("sitemap.xml", "sitemap-locations.xml"):
    s = io.open(os.path.join(ROOT, f), encoding="utf-8").read()
    for m in re.finditer(r"(?s)<url>(.*?)</url>", s):
        blk = m.group(1)
        g = lambda t: (re.search(r"<%s>([^<]+)</%s>" % (t, t), blk) or [None, None])[1] \
            if re.search(r"<%s>([^<]+)</%s>" % (t, t), blk) else None
        loc = re.search(r"<loc>([^<]+)</loc>", blk).group(1)
        alts = re.findall(r'hreflang="([^"]+)"\s+href="([^"]+)"', blk)
        entries.append({
            "loc": re.sub(r"\.html$", "", loc),
            "lastmod": g("lastmod"),
            "changefreq": g("changefreq"),
            "priority": g("priority"),
            "alternates": [[lang, re.sub(r"\.html$", "", h).replace("/?lang=en", "/en")]
                           for lang, h in alts],
        })

seen, out = set(), []
for e in entries:
    if e["loc"] in seen:
        continue
    seen.add(e["loc"])
    out.append(e)

io.open(os.path.join(ROOT, "web", "content", "sitemap.json"), "w", encoding="utf-8").write(
    json.dumps(out, ensure_ascii=False, indent=1))
print("sitemap entries:", len(out))
print("entries still ending .html:", sum(1 for e in out if e["loc"].endswith(".html")))
print("entries with alternates:", sum(1 for e in out if e["alternates"]))
