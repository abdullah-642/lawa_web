# -*- coding: utf-8 -*-
"""
Puts the generated articles on the index and in the sitemap.

It is ADDITIVE ONLY. It never edits or removes a line that is already in
blog.html or sitemap.xml, because every existing SEO string on this site is
locked. A new page that is in neither file is a page nobody will ever find,
so new URLs do have to be appended, and only appended.

  python tools/publish-articles.py          # show what it would add
  python tools/publish-articles.py --write  # add it
"""
import io, os, json, sys, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://www.liwa1.com'

def topics():
    d = os.path.join(ROOT, 'tools', 'articles')
    out = []
    for f in sorted(os.listdir(d)):
        if f.endswith('.json'):
            out.append(json.load(io.open(os.path.join(d, f), encoding='utf-8')))
    return out

def main():
    write = '--write' in sys.argv
    ts = topics()

    bp = os.path.join(ROOT, 'blog.html')
    blog = io.open(bp, encoding='utf-8').read()
    sp = os.path.join(ROOT, 'sitemap.xml')
    smap = io.open(sp, encoding='utf-8').read()

    new_cards, new_urls = [], []
    for t in ts:
        slug, cat = t['slug'], t['cat']
        href = 'blog/%s.html' % slug
        if href not in blog:
            words = sum(len(re.sub(r'<[^>]+>', ' ', x).split())
                        for s in t['sections'] for x in s.get('p', []) + s.get('ul', []))
            mins = max(5, round(words / 180))
            excerpt = re.sub(r'<[^>]+>', '', t['desc'])
            excerpt = excerpt.split('،')[0][:110]
            new_cards.append(
                '          <article class="blog-card"><a href="%s" class="bc-link">'
                '<h2 class="bc-title">%s</h2><div class="bc-cat">%s</div>'
                '<p class="bc-excerpt">%s.</p><div class="bc-meta"><span>%d دقائق</span></div>'
                '</a></article>' % (href, t['title'], cat, excerpt, mins))
        loc = '%s/blog/%s.html' % (SITE, slug)
        if loc not in smap:
            new_urls.append('  <url><loc>%s</loc><lastmod>%s</lastmod>'
                            '<changefreq>monthly</changefreq><priority>0.7</priority></url>'
                            % (loc, t.get('date', '2026-11-27')))

    print('cards to add: %d   sitemap urls to add: %d' % (len(new_cards), len(new_urls)))
    if not write:
        print('(dry run, pass --write to apply)')
        return

    if new_cards:
        anchor = blog.rindex('</article>') + len('</article>')
        blog = blog[:anchor] + '\n' + '\n'.join(new_cards) + blog[anchor:]
        io.open(bp, 'w', encoding='utf-8', newline='').write(blog)
    if new_urls:
        anchor = smap.rindex('</urlset>')
        smap = smap[:anchor] + '\n'.join(new_urls) + '\n' + smap[anchor:]
        io.open(sp, 'w', encoding='utf-8', newline='').write(smap)
    print('written')

if __name__ == '__main__':
    main()
