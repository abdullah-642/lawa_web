# How a Liwa article topic file is written

One JSON file per article, named `<slug>.json`, in this folder. The slug, the
category, the title and the angle all come from `tools/topic-plan.tsv`
(tab separated: slug, cat, title, angle). Never invent a topic; never change a
slug. `python tools/gen-articles.py` renders the HTML and refuses a file that
breaks the rules below.

Read `tools/articles/khamat-hajar-spa.json` first. It is the reference, and the
bar: real engineering substance, written for an owner who is about to spend
money, not for a search engine.

## The schema

```jsonc
{
  "slug":  "from the plan, exactly",
  "cat":   "from the plan, exactly",
  "crumb": "two to four words, the short name of the subject",
  "title": "the plan's title, verbatim",
  "desc":  "150 to 165 characters. States what the reader gets, names the
            subject, ends with: من لواء كونسبت في الرياض.",
  "keywords": ["6 to 9 Arabic phrases a real owner would type"],
  "human_date": "٢٠٢٦",
  "intro": "two <p> blocks of HTML. The first opens on the reader's actual
            problem, not on a definition. The second says what the guide covers.",
  "sections": [ { "h": "heading", "p": ["paragraph", "..."], "ul": ["item"] } ],
  "faq": [ ["question", "answer"], ... ],
  "services": [ ["file.html", "اسم الخدمة"], ... ],
  "related":  [ ["slug", "اسم المقالة"], ... ]
}
```

## The rules the generator enforces, and will reject you for

1. **No em dash and no en dash** anywhere. Not in the title, not in a heading,
   not in the description. Use a colon, a comma, or a new sentence.
2. **No price, no figure of money, no percentage of saving, no duration
   guarantee.** Not in the body, not in the FAQ. The price block is already in
   the template and sends the reader to WhatsApp. A written price is a lie the
   company then has to honour.
3. Eight to eleven `sections`, each with one `h` and one or two `p`. At most
   three sections carry a `ul`.
4. Three to five `faq` entries. The last one always ends by pointing at
   WhatsApp 966544668836.
5. At least two `services` and at least three `related`. Every service file must
   exist in `services/`; every related slug must exist in `blog/` or in the plan.
6. Arabic only in the prose. Latin only inside a technical term where no Arabic
   equivalent is used in the trade.

## What makes an article good here, and what makes it slop

- **Good:** it names the failure mode. "The polished stone looks fine in the
  catalogue and is dangerous on a wet floor." The reader learns something they
  can act on in their next supplier meeting.
- **Good:** it gives the reader a question to ask, a check to run, a trade off
  to weigh. It respects that they are spending their own money.
- **Slop:** "التصميم الداخلي فنّ وعلم", "الجودة هي أساس النجاح", a paragraph that
  could sit under any of the other 299 titles. If a paragraph survives being
  moved to another article, delete it and write a real one.
- **Slop:** repeating the title in every heading, or stuffing the keyword.
- Never invent a project name, a client, a metric, an award or a staff member.
  The only facts about the company: founded 2017, a brand within مجموعة غرين زون,
  based in Riyadh, design and build and site supervision under one roof, four
  stages from brief to handover.
- **Do NOT write a closing section about the company.** The template already
  renders one, headed لماذا لواء كونسبت لمشروعك, on every page. A second one is
  the same block printed twice on the same screen.
- **No sentence may appear in two articles, and that includes a list item.**
  Not one. A filler bullet pasted into every list is the same defect as a
  filler paragraph, only smaller and easier to miss. Every `ul` item is
  about the subject of its own section.
- **The rest of the rule:** A company blurb copied
  into 300 files is 300 pages of duplicate content, and search engines read it
  exactly that way. Every `sections` entry is about the SUBJECT, start to
  finish. If you want to say what the studio does about this subject, say it
  about THIS subject: "كيف نتعامل مع اختيار الخامات في لواء" works because it
  could not be moved to another article. "معالجة الموضوع في لواء" does not.
- Eight to eleven sections means eight to eleven sections ABOUT THE TOPIC.

## Length

Six hundred and fifty to one thousand one hundred Arabic words of body prose,
intro included. The floor is deliberately low. A word count is a target that
gets hit with filler when there is nothing left to say, and filler is worth
less than nothing here: it buries the real sentences the reader came for.
Write what the subject actually holds, then stop. An article of seven hundred
honest words beats one of eleven hundred padded ones, every time.

**The filler that got 25 articles rejected once already:** a section that opens
with one real sentence and then adds two paragraphs of "وفي مراجعة <الموضوع> لا
يكفي اعتماد الرسم ... في مراجعة <اسم القسم> اطلب توضيح المسار". Swapping the
heading into a fixed sentence is mail merge. The gate now detects it by shape
and will reject the batch. The FAQ is counted separately and is not part of that number.

## The FAQ is part of the article, not a footer

Every question is one a real owner of THIS kind of project would ask, and every
answer is written for this article alone. The same four answers pasted into
three hundred files is three hundred identical FAQPage blocks in the structured
data, which is the single easiest duplicate-content pattern for a search engine
to see. Only the last answer may follow a fixed shape: it points at WhatsApp
966544668836, and even then it names what to send about THIS subject.

## The gate

```
python tools/gen-articles.py      # renders, and refuses a file that breaks a rule
python tools/check-articles.py    # reads all the files TOGETHER
```

`check-articles.py` is the one that matters. It compares every sentence in
every file, the FAQ answers included, against every other file, and it fails if
any sentence appears twice anywhere. It also checks the dashes, the prices, the
section count, the word count and that every service and related link resolves.
A batch is not finished until it prints `RESULT: pass`.

## Before you hand back

```
python tools/gen-articles.py            # must render every file with no error
node <hallmark>/scripts/sloplint.mjs blog/<slug>.html --genre modern-minimal
```
Zero FAIL on every page you produced.
