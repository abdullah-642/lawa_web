# -*- coding: utf-8 -*-
"""
The article gate. It reads every topic file in tools/articles/ TOGETHER and
fails on anything that only shows up when you compare the files to each other.

The generator checks one file at a time, so it cannot see boilerplate. This can.
It is the gate: a batch is not done until this exits 0.

  python tools/check-articles.py
"""
import io, os, json, re, sys, collections

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, 'tools', 'articles')
SERVICES = os.path.join(ROOT, 'services')
BLOG = os.path.join(ROOT, 'blog')
PLAN = os.path.join(ROOT, 'tools', 'topic-plan.tsv')

MONEY = re.compile(r'(\d[\d,\.]*\s*(ريال|ر\.س|SAR|ألف|مليون))|%|٪')
DASH = re.compile(r'[\u2014\u2013]')

def strip(t):
    return re.sub(r'<[^>]+>', ' ', t)

def sentences(t):
    for s in re.split(r'[.!?\n]', strip(t)):
        s = s.strip()
        if len(s.split()) >= 6:
            yield s

def main():
    files = sorted(f for f in os.listdir(D) if f.endswith('.json'))
    if not files:
        print('no topic files'); return 1

    plan = set()
    if os.path.exists(PLAN):
        for line in io.open(PLAN, encoding='utf-8'):
            if line.strip():
                plan.add(line.split('\t')[0].strip())
    blog_slugs = {f[:-5] for f in os.listdir(BLOG) if f.endswith('.html')}
    svc_files = {f for f in os.listdir(SERVICES) if f.endswith('.html')}

    seen = collections.defaultdict(set)
    cross_shapes = collections.defaultdict(set)
    store = {}
    fail = []

    for f in files:
        t = json.load(io.open(os.path.join(D, f), encoding='utf-8'))
        slug = t['slug']
        body = [t['intro']] + [x for s in t['sections']
                               for x in s.get('p', []) + s.get('ul', [])]
        faq = [a for q, a in t['faq']] + [q for q, a in t['faq']]
        allt = ' '.join(body + faq + [t['title'], t['desc']])

        if DASH.search(allt):
            fail.append((slug, 'an em dash or en dash'))
        m = MONEY.search(strip(allt))
        if m:
            fail.append((slug, 'a price or a percentage: %r' % m.group(0)))
        if not (8 <= len(t['sections']) <= 11):
            fail.append((slug, '%d sections, want 8 to 11' % len(t['sections'])))
        words = len(strip(' '.join(body)).split())
        if words < 650:
            fail.append((slug, 'only %d words of body prose' % words))
        for h, _ in t['services']:
            if h not in svc_files:
                fail.append((slug, 'service page does not exist: %s' % h))
        for rs, _ in t['related']:
            if rs not in blog_slugs and rs not in plan:
                fail.append((slug, 'related slug does not exist: %s' % rs))

        # Mail merge: the same sentence with one word swapped per section is
        # still one sentence. Compare the SHAPE, not the string: drop the two
        # longest words of each sentence and see whether the rest repeats
        # inside this one file.
        shapes = collections.Counter()
        for s in (strip(y).strip() for y in body):
            w = s.split()
            if len(w) < 7:
                continue
            drop = set(sorted(w, key=len, reverse=True)[:3])
            shapes[' '.join(x for x in w if x not in drop)] += 1
        for shape in shapes:
            cross_shapes[shape].add(slug)
        for shape, n in shapes.items():
            if n >= 3:
                fail.append((slug, 'the same sentence shape %d times inside one '
                                   'article, which is mail merge, not writing: %s'
                                   % (n, shape[:70])))
                break

        # EVERY sentence, body and FAQ alike, is checked across files
        for s in sentences(' '.join(body + faq)):
            k = re.sub(r'\s+', '', s)
            seen[k].add(slug)
            store[k] = s

    # A shape that shows up in two different articles is the same template
    # with a different word dropped into it, which is mail merge across files.
    for shape, slugs in cross_shapes.items():
        if len(slugs) > 1:
            fail.append((', '.join(sorted(slugs)[:3]),
                         'one sentence shape reused across %d articles: %s'
                         % (len(slugs), shape[:60])))

    shared = {k: v for k, v in seen.items() if len(v) > 1}
    print('topic files: %d' % len(files))
    print('sentences shared by more than one article: %d' % len(shared))
    for k, v in list(shared.items())[:10]:
        print('   in %d articles: %s' % (len(v), store[k][:90]))
    for slug, why in fail[:20]:
        print('   FAIL %s: %s' % (slug, why))

    bad = len(shared) + len(fail)
    print('RESULT: %s' % ('pass' if bad == 0 else 'FAIL, %d problem(s)' % bad))
    return 0 if bad == 0 else 1

if __name__ == '__main__':
    sys.exit(main())
