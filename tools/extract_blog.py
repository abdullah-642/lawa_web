# -*- coding: utf-8 -*-
"""Lift the blog index exactly as published: its sections, their heads, and
every card with its own title, category, excerpt and date."""
import io, os, re, json, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = io.open(os.path.join(ROOT, "blog.html"), encoding="utf-8").read()

def t(x):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"(?s)<[^>]+>", " ", x))).strip()

sections = []
# The live markup carries a duplicate class attribute
# (<div class="blog-grid" class="blog-section">), so the second class never
# applies in a browser. Anchor on the heads instead and take what follows.
parts = re.split(r'(?is)<h2 class="blog-section-head">', s)
for part in parts[1:]:
    head, _, rest = part.partition("</h2>")
    h2 = re.match(r"(?s)(.*)", head)
    p_ = re.search(r"(?is)<p[^>]*>(.*?)</p>", rest.split('<article', 1)[0])

    # the cards for this head run until the next head, which the split removed
    cards = []
    for a in re.finditer(r'(?is)<a href="([^"]+)" class="bc-link">(.*?)</a>', rest):
        href, c = a.group(1), a.group(2)
        cards.append({
            "href": href,
            "title": t(re.search(r'(?is)<h2 class="bc-title">(.*?)</h2>', c).group(1))
                     if re.search(r'(?is)<h2 class="bc-title">', c) else "",
            "cat": t(re.search(r'(?is)<div class="bc-cat">(.*?)</div>', c).group(1))
                   if re.search(r'(?is)<div class="bc-cat">', c) else "",
            "excerpt": t(re.search(r'(?is)<p class="bc-excerpt">(.*?)</p>', c).group(1))
                       if re.search(r'(?is)<p class="bc-excerpt">', c) else "",
            "meta": t(re.search(r'(?is)<div class="bc-meta">(.*?)</div>', c).group(1))
                    if re.search(r'(?is)<div class="bc-meta">', c) else "",
        })

    sections.append({
        "title": t(h2.group(1)) if h2 else "",
        "lead": t(p_.group(1)) if p_ else "",
        "cards": cards,
    })

# a card may appear under more than one head because of the split; keep the first
seen = set()
for sec in sections:
    keep = []
    for c in sec["cards"]:
        if c["href"] in seen:
            continue
        seen.add(c["href"])
        keep.append(c)
    sec["cards"] = keep
sections = [x for x in sections if x["cards"]]

total = sum(len(x["cards"]) for x in sections)
io.open(os.path.join(ROOT, "web", "content", "blog.json"), "w", encoding="utf-8").write(
    json.dumps(sections, ensure_ascii=False, indent=1))

print("sections:", len(sections), "cards:", total)
missing = [c["href"] for sec in sections for c in sec["cards"] if not c["title"]]
print("cards missing a title:", len(missing), missing[:5])

# every card must point at a file that exists
dead = [c["href"] for sec in sections for c in sec["cards"]
        if not os.path.exists(os.path.join(ROOT, c["href"].replace("/", os.sep)))]
print("cards pointing nowhere:", len(dead), dead[:5])

# every article must be reachable from the index
listed = {c["href"] for sec in sections for c in sec["cards"]}
on_disk = {"blog/" + f for f in os.listdir(os.path.join(ROOT, "blog")) if f.endswith(".html")}
print("articles on disk not listed:", len(on_disk - listed), sorted(on_disk - listed)[:5])
