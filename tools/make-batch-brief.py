# -*- coding: utf-8 -*-
"""
Writes the brief for one batch of articles.

  python tools/make-batch-brief.py 2            # topics 26 to 50
  python tools/make-batch-brief.py 2 --size 25

The brief is printed to stdout. Everything the implementer needs is in it,
because it sees nothing else: no repo memory, no chat, no earlier brief.
"""
import io, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAN = os.path.join(ROOT, 'tools', 'topic-plan.tsv')

TEMPLATE = '''# Write batch {n} of the Liwa Concept blog

Lines {start} to {end} of `tools/topic-plan.tsv`, which are the {count} topics
listed at the end of this brief. One JSON topic file per topic, written to
`tools/articles/<slug>.json`.

This is Arabic content authoring for a real Saudi interior design and fit out
company. The prose is the deliverable. The JSON is only the container.

# Read before writing anything, in this order

1. `tools/articles/SPEC.md`. All of it. It carries the schema, the hard rules
   and the two failure modes that have already cost four rework rounds.
2. `tools/articles/khamat-hajar-spa.json`. The reference. Every paragraph in it
   belongs to its own section and could not be moved anywhere else. That is the
   bar, and it is the whole job.
3. `tools/check-articles.py`. The gate. Read it so you know what it measures.

# The two ways this has gone wrong before, do not repeat them

**Shared boilerplate.** A closing section about the company, a filler bullet, a
set of FAQ answers, pasted into every file. The gate now fails any sentence of
six words or more that appears in two articles, FAQ included.

**Mail merge.** A section that opens with one real sentence and then repeats a
fixed two paragraph tail with the heading swapped in. The gate now fails any
sentence shape that appears three or more times inside one article. One batch
measured 96 percent filler this way. Do not chase the word count: write what
the subject holds and stop.

# Hard rules

- No em dash and no en dash anywhere.
- No price, no sum of money, no currency, no percentage, no duration guarantee.
  Not in the body, not in the FAQ. A written price is a promise the company
  then has to honour.
- No invented project, client, metric, case study count, award, certification
  or staff member. The only company facts: founded 2017, a brand within
  مجموعة غرين زون, based in Riyadh, design and build and site supervision under
  one roof, four stages from brief to handover, WhatsApp 966544668836.
- Arabic prose only, except a technical term the trade uses untranslated.
- 8 to 11 sections, 650 to 1100 words of body prose including the intro,
  3 to 5 FAQ entries, at least 2 service links, at least 3 related links.
- Every `services` file must exist in `services/`. Every `related` slug must
  exist in `blog/` or in `tools/topic-plan.tsv`.
- Take slug, cat and title from the plan verbatim. Never invent a topic.

# What a paragraph must carry

A failure mode and its cause, a trade off and how to decide it, a dimension or
a ratio, a check the owner can run on site, or a rule about what must happen
before what. If a paragraph could move to another section without anyone
noticing, it is filler: delete it.

# Files you may touch

Only new files in `tools/articles/`. Do not touch `SPEC.md`,
`khamat-hajar-spa.json`, `gen-articles.py`, `check-articles.py`,
`topic-plan.tsv`, `blog.html`, any sitemap, or anything under `blog/` that you
did not generate.

# The gate

```
python tools/gen-articles.py
python tools/check-articles.py
```

`check-articles.py` must print `RESULT: pass`. Nothing else counts as done, and
editing the checker to make it pass is not an option. Delete the HTML the
generator wrote under `blog/` when you are finished. Do not commit.

# Report

The exact final output of `python tools/check-articles.py`, the word count
range across your articles, and any topic whose angle you had to interpret.

# The {count} topics for this batch

{topics}
'''

def main():
    n = int(sys.argv[1])
    size = 25
    if '--size' in sys.argv:
        size = int(sys.argv[sys.argv.index('--size') + 1])
    lines = [l.rstrip('\n') for l in io.open(PLAN, encoding='utf-8') if l.strip()]
    start, end = (n - 1) * size, min(n * size, len(lines))
    rows = lines[start:end]
    if not rows:
        print('batch %d is past the end of the plan' % n, file=sys.stderr)
        return 1
    topics = '\n'.join(
        '%2d. slug: %s\n    cat: %s\n    title: %s\n    angle: %s'
        % ((start + i + 1,) + tuple(r.split('\t')))
        for i, r in enumerate(rows))
    text = TEMPLATE.format(n=n, start=start + 1, end=end,
                           count=len(rows), topics=topics)
    # Always write UTF-8 to a file. Printing Arabic to a Windows console
    # re-encodes it into the code page and the brief arrives as mojibake.
    out = None
    if '-o' in sys.argv:
        out = sys.argv[sys.argv.index('-o') + 1]
    else:
        out = os.path.join(ROOT, 'tools', 'brief-batch-%d.txt' % n)
    io.open(out, 'w', encoding='utf-8', newline='').write(text)
    print('wrote %s  (%d topics, lines %d to %d)' % (out, len(rows), start + 1, end))
    return 0

if __name__ == '__main__':
    sys.exit(main())
