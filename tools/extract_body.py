# -*- coding: utf-8 -*-
"""Lift the real prose out of every live page, verbatim.

Rules this file obeys:
  * no sentence is rewritten, shortened or generated
  * icon <svg> wrappers are dropped, inline <strong>/<em>/<a> are kept
  * a page that does not match its expected shape is reported, never guessed
"""
import io, os, re, json, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ICON = re.compile(r"(?is)<svg.*?</svg>|<span class=\"faq-icon\".*?</span>")


import posixpath

def resolve(href, page_dir):
    """Turn a live relative href into the migrated absolute route.

    The page's own directory is the base, so a sibling link such as
    "tasameem-spa-2026.html" inside blog/ resolves to "/blog/tasameem-spa-2026"
    and not to "/tasameem-spa-2026".
    """
    if not href or re.match(r"^(https?:|mailto:|tel:|#|//)", href, re.I):
        return href
    frag = ""
    if "#" in href:
        href, _, frag = href.partition("#")
        frag = "#" + frag
    if href.startswith("/"):
        out = href
    else:
        out = "/" + posixpath.normpath(posixpath.join(page_dir, href)).lstrip("/")
    out = re.sub(r"\.html$", "", out)
    if out.endswith("/index"):
        out = out[: -len("index")]
    return (out or "/") + frag

HREF = re.compile(r'href="([^"]+)"')

def rewrite(obj, page_dir):
    """Rewrite every href the extractor kept, at any depth."""
    if isinstance(obj, str):
        return HREF.sub(lambda m: 'href="%s"' % resolve(m.group(1), page_dir), obj)
    if isinstance(obj, list):
        return [rewrite(x, page_dir) for x in obj]
    if isinstance(obj, dict):
        return {k: (resolve(v, page_dir) if k == "href" and isinstance(v, str)
                    else rewrite(v, page_dir)) for k, v in obj.items()}
    return obj


def rd(p):
    return io.open(os.path.join(ROOT, p), encoding="utf-8").read()

def clean(x):
    x = ICON.sub("", x)
    x = re.sub(r"\s+", " ", x).strip()
    return x

def text(x):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"(?s)<[^>]+>", " ", ICON.sub("", x)))).strip()

def rich(x):
    """keep only the inline tags we render; drop everything else"""
    x = clean(x)
    x = re.sub(r"(?i)</?(?!/?(strong|em|b|i|a|bdi)\b)[a-z][^>]*>", "", x)
    return x.strip()

def paras(block):
    return [rich(m) for m in re.findall(r"(?is)<p[^>]*>(.*?)</p>", block) if text(m)]

def items(block):
    return [text(m) for m in re.findall(r"(?is)<li[^>]*>(.*?)</li>", block) if text(m)]

def sec(cls, s, all=False):
    pat = r'(?is)<section class="[^"]*\b%s\b[^"]*".*?</section>' % cls
    return re.findall(pat, s) if all else (re.search(pat, s).group(0) if re.search(pat, s) else "")

def service(s):
    out = {}
    out["intro"] = paras(sec("svc-intro", s))

    blocks = []
    for m in re.finditer(
        r'(?is)<div class="svc-item-head">(.*?)</div>\s*</div>\s*<div class="svc-item-body">(.*?)</div>', s):
        head, body = m.group(1), m.group(2)
        # the list is pulled out first, or an unclosed <p> swallows it and the
        # same bullets come back a second time as prose
        prose = re.sub(r"(?is)<ul[^>]*>.*?</ul>", "", body)
        blocks.append({
            "title": text(re.search(r"(?is)<h2[^>]*>(.*?)</h2>", head).group(1))
                     if re.search(r"(?is)<h2", head) else "",
            "paras": paras(prose),
            "features": items(body),
        })
    out["blocks"] = blocks

    out["why"] = [
        {"title": text(re.search(r"(?is)<h3[^>]*>(.*?)</h3>", c).group(1)) if re.search(r"(?is)<h3", c) else "",
         "paras": paras(c)}
        for c in re.findall(r'(?is)<div class="svc-why-card">(.*?)</div>\s*(?=<div class="svc-why-card"|</div>)', s)
    ]
    out["whyTitle"] = text(re.search(r"(?is)<section class=\"[^\"]*svc-why.*?<h2[^>]*>(.*?)</h2>", s).group(1)) \
        if re.search(r"(?is)<section class=\"[^\"]*svc-why.*?<h2", s) else ""

    out["faq"] = [
        {"q": text(q), "a": rich(a)}
        for q, a in re.findall(
            r'(?is)<button class="faq-q"[^>]*>(.*?)</button>\s*<div class="faq-a"><div class="faq-a-inner">(.*?)</div>', s)
    ]
    out["faqTitle"] = text(re.search(r"(?is)<section class=\"[^\"]*svc-faq.*?<h2[^>]*>(.*?)</h2>", s).group(1)) \
        if re.search(r"(?is)<section class=\"[^\"]*svc-faq.*?<h2", s) else ""

    cta = sec("svc-cta", s)
    out["cta"] = {
        "title": text(re.search(r"(?is)<h2[^>]*>(.*?)</h2>", cta).group(1)) if re.search(r"(?is)<h2", cta) else "",
        "paras": paras(cta),
    }

    out["related"] = []
    for block in sec("svc-related", s, all=True):
        out["related"].append({
            "title": text(re.search(r"(?is)<h2[^>]*>(.*?)</h2>", block).group(1)) if re.search(r"(?is)<h2", block) else "",
            "links": [{"href": h, "label": text(l)}
                      for h, l in re.findall(r'(?is)<a[^>]*href="([^"]+)"[^>]*>(.*?)</a>', block)],
        })
    return out

def article(s):
    main = re.search(r'(?is)<article class="article-body".*?</article>', s)
    main = main.group(0) if main else (re.search(r"(?is)<main.*?</main>", s) or re.search(r"(.*)", s)).group(0)
    out = {"intro": [], "sections": [], "faq": [], "related": [], "tags": [], "cta": {}, "notice": []}

    # everything before the first <h2> is the standfirst
    head = re.split(r"(?i)<h2", main, 1)[0]
    out["intro"] = paras(head)

    for m in re.finditer(r"(?is)<h2[^>]*>(.*?)</h2>(.*?)(?=<h2|<div class=\"article-tags|<div class=\"article-cta|<div class=\"article-related|</article)", main):
        t = text(m.group(1))
        if not t:
            continue
        body = m.group(2)
        out["sections"].append({
            "title": t,
            "paras": paras(re.sub(r'(?is)<div class="price-notice".*?</div>', "", body)),
            "items": items(body),
        })

    notice = re.search(r'(?is)<div class="price-notice">(.*?)</div>', main)
    if notice:
        out["notice"] = paras(notice.group(1))

    cta = re.search(r'(?is)<div class="article-cta">(.*?)</div>', main)
    if cta:
        c = cta.group(1)
        out["cta"] = {
            "title": text(re.search(r"(?is)<h3[^>]*>(.*?)</h3>", c).group(1)) if re.search(r"(?is)<h3", c) else "",
            "paras": paras(c),
        }

    out["tags"] = [text(x) for x in re.findall(r'(?is)<span class="tag">(.*?)</span>', main)]
    out["related"] = [
        {"href": h,
         "cat": text(re.search(r'(?is)<span class="rc-cat">(.*?)</span>', blk).group(1)) if re.search(r'(?is)<span class="rc-cat">', blk) else "",
         "label": text(re.search(r'(?is)<span class="rc-t">(.*?)</span>', blk).group(1)) if re.search(r'(?is)<span class="rc-t">', blk) else ""}
        for h, blk in re.findall(r'(?is)<a href="([^"]+)" class="related-card">(.*?)</a>', main)
    ]

    # the questions and answers live in the page's own FAQPage data
    for raw in re.findall(r"(?s)<script[^>]*ld\+json[^>]*>(.*?)</script>", s):
        if "FAQPage" not in raw:
            continue
        try:
            d = json.loads(raw)
        except Exception:
            continue
        for q in d.get("mainEntity", []) or []:
            a = (q.get("acceptedAnswer") or {}).get("text", "")
            if q.get("name") and a:
                out["faq"].append({"q": q["name"].strip(), "a": a.strip()})
        break

    return out

if __name__ == "__main__":
    pages = json.load(io.open(os.path.join(ROOT, "web", "content", "pages.json"), encoding="utf-8"))
    report, bodies = [], {}
    for p in pages:
        s = rd(p["path"])
        if p["path"].startswith("services/") or p["path"].startswith("en/services/"):
            b = service(s); kind = "service"
        elif p["path"].startswith("blog/"):
            b = article(s); kind = "article"
        else:
            b = {}; kind = "page"
        b["kind"] = kind
        # every href the page carried is resolved against that page's folder
        page_dir = os.path.dirname(p["path"]) or ""
        b = rewrite(b, page_dir)
        b["kind"] = kind
        bodies[p["path"]] = b

        if kind == "service":
            report.append((p["path"], len(b["blocks"]), len(b["why"]), len(b["faq"]), len(b["related"])))
        elif kind == "article":
            report.append((p["path"], len(b["sections"]), 0, len(b["faq"]), len(b["related"])))

    io.open(os.path.join(ROOT, "web", "content", "bodies.json"), "w", encoding="utf-8").write(
        json.dumps(bodies, ensure_ascii=False, indent=1))

    thin = [r for r in report if r[1] == 0]
    nofaq = [r for r in report if r[3] == 0]
    print("bodies extracted:", len(bodies))
    print("pages with 0 content blocks:", len(thin), [t[0] for t in thin][:8])
    print("pages with 0 faq:", len(nofaq), [t[0] for t in nofaq][:8])
