# Liwa Concept — the locked design system

Every page on this site reads this file. Pages share the theme, the type and the
accent; they differ only in shape. Nothing below is a suggestion.

Built with Hallmark v2.0.0 · genre: editorial · theme: brand · redesign: full.

---

## 1. Where it comes from

The system is read from the company's own wordmark, not invented beside it:

| In the mark | In the system |
|---|---|
| Charcoal on off-white stock, no third colour | `--color-ink` on `--color-paper`; travertine is the only other hue |
| A high-contrast Didone for *Liwa* | Playfair Display for Latin, Amiri for Arabic |
| Two slabs with a hairline of light between them | **the slot**: the page's spine, which every block straddles |
| `CONCEPT DESIGN` in wide-tracked capitals | stays inside the mark. Gate 67 forbids repeating it as page text |
| The full stop after *Liwa* | display lines end in a full stop, never a dash |

## 2. The files

```
tokens.css    every colour, size, face and duration. The ONLY place a literal lives.
base.css      the reset, the element defaults, the RTL logic, the reduced-motion block.
styles.css    the shared chrome (masthead, buttons, colophon, WhatsApp) + the home page.
services.css  the service-page shapes.
blog.css      the article and index shapes.
```

Every stylesheet opens with the Hallmark stamp, the critique line, then any
waivers, then `@import url("./tokens.css");` and `@import url("./base.css");`.
A page links `styles.css` first, then its own sheet.

**No colour literal, no `font-family` literal and no raw length past the token
block.** If a value is needed and no token holds it, add the token.

## 3. Colour

Posture **restrained**: one hue beyond the stock and the ink, and it appears
only in small signals. Measured in sRGB against WCAG 2.1, never judged by eye.

| Use | Token | Ratio on the stock |
|---|---|---|
| The stock | `--color-paper` `#f8f7f4` | — |
| The travertine band | `--color-paper-2` `#f0ece6` | — |
| Deep stone (ink and ink-2 only) | `--color-paper-3` `#e4ddd4` | — |
| Body ink | `--color-ink` `#14110e` | **17.51:1** |
| Secondary ink | `--color-ink-2` `#46413d` | **9.33:1** |
| Labels, captions, meta | `--color-muted` `#6e6862` | **5.14:1** |
| Travertine, the one signal | `--color-accent` `#7d634c` | **5.19:1** |
| Travertine on a hover or a link | `--color-accent-deep` `#644933` | **7.65:1** |
| The stock on an ink fill | `--color-accent-ink` | **17.51:1** |
| The slot and the hairlines | `--color-rule` / `--color-rule-2` | — |

**Never pure black and never pure white**: the editorial genre refuses both, and
the stock is warm.

**Travertine is a signal, not a surface and not display type.** It sets a link,
a hover, a small category label and a list mark. Every display line on the site
is ink, at one weight and one colour (38iii). `--color-paper-3` carries ink and
`--color-ink-2` only; `--color-muted` falls to 4.09:1 on it.

## 4. Type

| Role | Token | Face |
|---|---|---|
| Display, Arabic | `--font-display-ar` | Amiri 700 |
| Display, Latin | `--font-display` | Playfair Display 500 |
| Body, labels, nav, controls, figures | `--font-body` | IBM Plex Sans Arabic |

Playfair carries no Arabic, so Amiri takes every Arabic glyph with the same
stroke modulation: the two scripts share one voice rather than one being pasted
onto the other. There is no mono: the body face sets every figure with
`tabular-nums lining-nums` through `.num`.

**The Arabic corrections, which override the Latin defaults:**

- `letter-spacing` is **0** on every Arabic run, set at the root. Tracking severs
  the cursive joins; this is the single worst Arabic type error.
- Arabic display runs at **1.34** leading, Latin at **1.04**. Amiri's ascenders
  and its marks need room a Latin leading never asks for, so every display block
  also takes `padding-block-start: 0.1em` or its first line clips.
- Body is **17px**, prose measure **50–80ch** (`--measure-prose` 68ch), leading 1.8.
- Western numerals throughout.
- Every Latin or numeric run inside Arabic takes `.ltr` or `<bdi>`. **Inside a
  table cell, isolate it without flipping the cell's direction**: `direction: ltr`
  drives the name to the far edge and collides it with the next column.
- `text-wrap: balance` stretches Arabic word spaces; display blocks switch it off.

**Never** an eyebrow, a tracked-capitals label, a small-caps label, or a `01`
numeral over a heading. **Never** one coloured or italic word inside a heading.

## 5. Layout

- One `.container`: `--container` 1440px, `--gutter` 72px. At 1920 the gutters
  grow; the measure and the grids do not.
- Spacing is the 4px scale only. Sections part by 120 / 160 / 200, and never by
  less than 120 (59).
- **Logical properties only.** `padding-inline-start`, `inset-inline-end`,
  `border-block-end` — never `left`/`right`. One sheet serves ar/rtl and en/ltr.
- Image-bearing grid tracks take `minmax(0, 1fr)`. Never a bare `1fr`.

### The slot

The page is a **Split Studio**: a 7/5 diptych whose halves are parted by one
hairline, the wordmark's own gap of light. It runs through the hero, every
section head, the about record, every expertise row, the contact block, the
colophon and every service page's banner and item row. Below 68rem the columns
fold to one and the slot goes with them.

The shape's own divider is a bare gutter. Taking the hairline instead is the one
decision changed from the shape, and it is why the page could not belong to
another studio.

- **Lines only.** Radius is 0 everywhere, shadows are none. Depth is a second
  hairline, a heavier rule or a one-step deeper stock. Never a filled card, a
  blur or a lifted panel.
- A section's close is a `--rule-heavy` rule over the one action, never a filled
  panel and never a box inside a box.

## 6. Motion

- `transform` and `opacity` only. Never `transition: all`, never animate
  `width`, `height`, `top` or `left`.
- **One entrance, then stillness.** The hero's two halves fade up 90ms apart via
  `.enters` / `.in`, scoped under `.js` so the page reads with scripting off, and
  `base.css` shows the end state at once under reduced motion. Nothing else on
  the site moves: no parallax, no scrub, no carousel, no loop.
- `cinema.js` stays in the repo and **no page loads it**: it belongs to the
  scroll-scrubbed hero, which this system does not use.

## 7. Controls

- **One filled primary per page**: `.btn.btn-primary`, the ink fill with the
  stock drawn on it. The masthead's `.btn-nav` is a hairline chip so the filled
  one belongs to the page's own close. Everything else is `.btn.btn-line` or a
  plain link. Every control is square: radius 0, 48px (40px in the bar).
- Every interactive element has `:focus-visible`, an `outline`, appearing
  instantly, never animated. Inputs take an inset outline, never a border change.
- Fields are a single hairline under the input, `--color-muted` at 5.14:1, with
  the label above. Constant border width; disabled by `opacity: 0.55` +
  `cursor: not-allowed` + the native attribute together. Every field has a
  `<label for>`, a `name`, the right `type` and `inputmode`.
- Eight states on every control: rest, hover, active, focus-visible, disabled,
  and the on-ink variants.

## 8. The chrome, shared by every page

**Masthead** (`.masthead`): the wordmark on a line of its own over a sticky
hairline bar carrying the nav, the language toggle and one chip. The wordmark SVG
is drawn in `currentColor`, which an `<img>` cannot inherit: on the stock it
needs nothing, in the colophon it takes `filter: brightness(0) invert(1)`. Under
60rem the nav collapses behind `.menu-btn`, whose `aria-expanded` the script keeps
true.

**Colophon** (`.site-footer`): the one ink surface besides the vision band. The
wordmark and one line on 5 columns, the real links on 7, parted by the slot, a
legal line under a hairline.

**WhatsApp** (`.wa-float`): one square tab, `inset-inline-start`, 48px, never
wrapping.

Every page carries, in this order:
`.skip-link` → `.masthead` → `<main id="main">` → `</main>` → `.site-footer` → `.wa-float`.

## 9. What is never touched

- **The SEO.** Every `<title>`, `<meta>`, `<link rel="canonical">`, `hreflang`,
  JSON-LD block and the `<h1>` text. Verified across all 191 pages: 0 changed.
  The redesign changes the `<body>` below the SEO block and nothing above it.
- The sitemaps, `robots.txt`, `llms.txt` and the verification files.
- `assets/logo.svg`, and every client's own mark in `index.html`'s sprite.
- The WhatsApp number `966544668836`, `info@liwa1.com`, `@liwa.ksa`.
- `i18n.js` keys that pages still reference.

## 10. Facts, and what may not be invented

Never a metric, a testimonial, a logo or a case-study count the project did not
already state. The real material is:

- Twelve named clients, in `index.html`'s register and its sprite.
- Founded 2017, a brand within مجموعة غرين زون, based in الرياض.
- Four service types on the home page, six cities, the service pages' own content.

`UNVERIFIED-CLAIMS.md` lists 55 places that still say "12 years" and "120+
projects", which contradict 2017 and the twelve named projects. They are the
owner's to settle.

## 11. The gate

Before any page ships:

```
node <hallmark>/scripts/sloplint.mjs <file> --genre editorial --render
```

Zero FAIL. Every REFLEX fixed or waived on the record, in the stamp, as three
`·`-separated fields: `/* Hallmark · waive <gate> · <guard evidence> · <reason> */`.
A Floor finding is never waived.
