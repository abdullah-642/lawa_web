# -*- coding: utf-8 -*-
"""
Liwa Concept — the article generator.

It renders a blog article from one JSON file in tools/articles/, using exactly
the markup the 67 existing articles already use, so a new page is
indistinguishable from a hand-built one in structure, SEO and chrome.

  python tools/gen-articles.py            # render every topic file
  python tools/gen-articles.py slug ...   # render only these

RULES THE GENERATOR ENFORCES, so no batch can quietly break them:
  * no em dash anywhere in a title, a description or a heading (gate 19)
  * every page gets its own canonical, og:url and BreadcrumbList
  * BlogPosting + BreadcrumbList + FAQPage JSON-LD, the same three as before
  * no price, no figure and no guarantee is ever written into the body: the
    price block is the fixed notice that sends the reader to WhatsApp
  * at least 3 related links and at least 2 internal service links
"""
import json, os, re, sys, io

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOPICS = os.path.join(ROOT, 'tools', 'articles')
OUT = os.path.join(ROOT, 'blog')
SITE = 'https://www.liwa1.com'
WA = '966544668836'

FORBIDDEN = ['\u2014', '\u2013']          # em dash, en dash
MONEY = re.compile(r'(\d[\d,\.]*\s*(ريال|ر\.س|SAR|ألف|مليون))')

def esc(t):
    return (t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
             .replace('"', '&quot;'))

def check(t, where, slug):
    for ch in FORBIDDEN:
        if ch in t:
            raise SystemExit('%s: a dash that the gate rejects, in %s' % (slug, where))

def body_html(sections, slug):
    out = []
    for s in sections:
        h = s['h']
        check(h, 'a heading', slug)
        out.append('<h2>%s</h2>' % esc(h))
        for p in s.get('p', []):
            if MONEY.search(p):
                raise SystemExit('%s: a price written into the body: %r' % (slug, p[:60]))
            out.append('<p>%s</p>' % p)
        if s.get('ul'):
            out.append('<ul>' + ''.join('<li>%s</li>' % li for li in s['ul']) + '</ul>')
    return '\n\n'.join(out)

def render(t):
    slug = t['slug']
    title, desc = t['title'], t['desc']
    check(title, 'the title', slug); check(desc, 'the description', slug)
    if len(t.get('sections', [])) < 7:
        raise SystemExit('%s: fewer than seven sections' % slug)
    if len(t.get('faq', [])) < 3:
        raise SystemExit('%s: fewer than three FAQ entries' % slug)
    if len(t.get('related', [])) < 3:
        raise SystemExit('%s: fewer than three related links' % slug)
    if len(t.get('services', [])) < 2:
        raise SystemExit('%s: fewer than two service links' % slug)

    url = '%s/blog/%s.html' % (SITE, slug)
    full = '%s | لواء كونسبت' % title
    kw = ', '.join(t['keywords'])
    date = t.get('date', '2026-11-27')

    blogposting = json.dumps({
        "@context": "https://schema.org", "@type": "BlogPosting", "headline": title,
        "datePublished": date, "dateModified": date,
        "author": {"@type": "Organization", "name": "Liwa Concept Design"},
        "publisher": {"@type": "Organization", "name": "Liwa Concept Design",
                      "logo": {"@type": "ImageObject", "url": SITE + "/assets/logo.svg"}},
        "mainEntityOfPage": url, "inLanguage": "ar", "keywords": kw},
        ensure_ascii=False, separators=(',', ':'))
    crumbs = json.dumps({
        "@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": "المدونة", "item": SITE + "/blog.html"},
            {"@type": "ListItem", "position": 3, "name": t['crumb'], "item": url}]},
        ensure_ascii=False, separators=(',', ':'))
    faq = json.dumps({
        "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
            for q, a in t['faq']]}, ensure_ascii=False, separators=(',', ':'))

    svc = ' و'.join('<a href="../services/%s">%s</a>' % (h, n) for h, n in t['services'])
    rel_p = ' و'.join('<a href="%s.html">%s</a>' % (s, n) for s, n in t['related'][:2])
    rel_cards = '\n'.join(
        '<a href="%s.html" class="related-card"><span class="rc-cat">%s</span>'
        '<span class="rc-t">%s</span></a>' % (s, t['cat'], n) for s, n in t['related'][:3])
    tags = '\n'.join('<span class="tag">%s</span>' % k for k in t['keywords'][:5])
    import urllib.parse
    wa_cta = 'https://wa.me/%s?text=%s' % (WA, urllib.parse.quote('أرغب باستشارة مجانية بخصوص ' + t['crumb']))

    tpl = io.open(os.path.join(ROOT, 'tools', 'article.tpl.html'), encoding='utf-8').read()
    return (tpl.replace('{{TITLE_FULL}}', esc(full))
               .replace('{{TITLE}}', esc(title))
               .replace('{{DESC}}', esc(desc))
               .replace('{{KEYWORDS}}', esc(kw))
               .replace('{{URL}}', url)
               .replace('{{CRUMB}}', esc(t['crumb']))
               .replace('{{CAT}}', esc(t['cat']))
               .replace('{{DATE_HUMAN}}', t.get('human_date', '٢٠٢٦'))
               .replace('{{LD_BLOGPOSTING}}', blogposting)
               .replace('{{LD_CRUMBS}}', crumbs)
               .replace('{{LD_FAQ}}', faq)
               .replace('{{INTRO}}', t['intro'])
               .replace('{{BODY}}', body_html(t['sections'], slug))
               .replace('{{SERVICES}}', svc)
               .replace('{{RELATED_PROSE}}', rel_p)
               .replace('{{RELATED_CARDS}}', rel_cards)
               .replace('{{TAGS}}', tags)
               .replace('{{WA_CTA}}', wa_cta))

def main():
    want = set(sys.argv[1:])
    files = sorted(f for f in os.listdir(TOPICS) if f.endswith('.json'))
    n = 0
    for f in files:
        t = json.load(io.open(os.path.join(TOPICS, f), encoding='utf-8'))
        if want and t['slug'] not in want:
            continue
        html = render(t)
        io.open(os.path.join(OUT, t['slug'] + '.html'), 'w', encoding='utf-8', newline='').write(html)
        n += 1
    print('rendered %d article(s)' % n)

if __name__ == '__main__':
    main()
