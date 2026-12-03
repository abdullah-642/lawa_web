# Liwa Concept — the locked design system

Every page on this site reads this file. Pages share the theme, the type and the
accent; they differ only in shape. Nothing below is a suggestion.

Built with Hallmark v2.0.0 · genre: modern-minimal · theme: Jade · redesign: full.

---

## 1. The decision this system rests on

The wordmark is a high-contrast serif. The site is not. That is deliberate and
it is the owner's call: **the serif lives inside the mark and nowhere else**, and
every other character on the site is a modern grotesque. The tension between the
two is the identity; it is not a mistake to be smoothed out.

## 2. The files

```
tokens.css    every colour, size, face and duration. The ONLY place a literal lives.
base.css      the reset, the element defaults, the RTL logic, the reduced-motion block.
styles.css    the shared chrome (masthead, buttons, footer, WhatsApp) + the home page.
services.css  the service-page shapes.
blog.css      the article and index shapes.
```

Every stylesheet opens with the Hallmark stamp, the critique line, then any
waivers, then `@import url("./tokens.css");` and `@import url("./base.css");`.
A page links `styles.css` first, then its own sheet.

**No colour literal, no `font-family` literal and no raw length past the token
block.** If a value is needed and no token holds it, add the token.

## 3. Colour, in two modes

**Light is the site.** It is the official surface and the one a visitor meets
unless they say otherwise. **Dark is a mode the reader chooses** with the button
in the bar, and that choice is remembered in `localStorage` under `liwa-theme`.
It is **never** taken from the operating system: `prefers-color-scheme` does not
switch this site, because the owner decided which surface is the brand's.

Only colour moves between the modes. Every scale, face, radius and duration is
declared once in `:root`; `:root[data-theme="dark"]` redeclares the colour
tokens and nothing else. One system, two ends of the lightness scale.

Posture **committed**: a near-white with a green cast and one deep jade that is
bright enough to be read, not only noticed. Measured in sRGB against WCAG 2.1,
never judged by eye.

| Use | Token | Light | Dark |
|---|---|---|---|
| The surface | `--color-paper` | `#f8fbf9` | `#0c110e` |
| A block | `--color-paper-2` | `#eef3f0` | `#161e1a` |
| A raised block | `--color-paper-3` | `#e2eae6` | `#222d28` |
| Body ink | `--color-ink` | **16.54:1** | **17.79:1** |
| Secondary ink | `--color-ink-2` | **9.52:1** | **13.15:1** |
| Labels, captions, meta | `--color-muted` | **6.21:1** | **7.61:1** |
| Jade, the one signal | `--color-accent` | `#007044` **5.95:1** | `#3be4a3` **11.68:1** |
| Jade dim | `--color-accent-dim` | **8.28:1** | **7.64:1** |
| The jade field | `--color-accent-fill` | surface on it **8.89:1** | **9.59:1** |

On the raised block, light: ink 14.08 · ink-2 8.11 · muted 5.29 · jade 5.06.
On the raised block, dark: ink 13.28 · ink-2 9.81 · muted 5.68 · jade 8.72.
All pass AA.

**A caption over a photograph belongs to neither mode.** The photograph does not
change when the surface does, so `--color-scrim` is dark and
`--color-ink-on-photo` is light in **both** modes.

**Depth is lightness, never a drop shadow.** `--shadow-card` is `none` and stays
`none`: a block rises by moving one step up the paper scale and by a hairline,
and on hover by `translateY(-4px)`.

## 4. Type

| Role | Token | Face |
|---|---|---|
| Display, Arabic | `--font-display-ar` | Readex Pro 600 |
| Display, Latin | `--font-display` | Space Grotesk 700, uppercase, tracked -0.03em |
| Body, labels, nav, controls, figures | `--font-body` | Readex Pro 300/400/500 |

No serif, no mono. The body face sets every figure with
`tabular-nums lining-nums` through `.num`.

**The Arabic corrections, which override the Latin defaults:**

- `letter-spacing` is **0** on every Arabic run, set at the root. Tracking severs
  the cursive joins: the single worst Arabic type error.
- Arabic display runs at **1.22** leading, Latin at **0.96** in capitals. Arabic
  has no capitals and collides at 0.96, so both are scoped to `:lang(en)`.
- Body is **17px**, weight 300 for long prose, measure 50–80ch, leading 1.8.
- Every Latin or numeric run inside Arabic takes `.ltr` or `<bdi>`. **Inside a
  table cell, isolate it without flipping the cell's direction**: `direction: ltr`
  drives the name to the far edge and collides it with the next column.

**Two traps this system has already fallen into, both now fixed:**

- Every `ch` cap is written `min(<n>ch, 100%)`. A bare `22ch` is wider than a
  375px screen and pushes the body past it (34).
- In a one-column grid, a `white-space: nowrap` control sets the whole track's
  width and every sibling stretches with it. Such a grid declares
  `grid-template-columns: minmax(0, 1fr)` and the control takes `justify-self: start`.
- `text-wrap: balance` is off on the service and article pages: inside a
  fit-content grid item Chrome lets a balanced head overrun its max-inline-size.

**Never** an eyebrow, a tracked-capitals label, a small-caps label, or a `01`
numeral over a heading. **Never** one coloured or italic word inside a heading.

## 5. Layout

- One `.container`: `--container` 1440px, `--gutter` 56px (20px under 60rem).
  At 1920 the gutters grow; the measure and the grids do not.
- Spacing is the 4px scale only. Sections part by 120 / 160 / 200.
- **Logical properties only.** Never `left`/`right`. One sheet serves ar and en.
- Image-bearing grid tracks take `minmax(0, 1fr)`. Never a bare `1fr`.

### The bento

The home page is a **Bento Grid** on twelve columns. The twelve delivered
projects are blocks of two sizes, laid 6+6, 3+3+3+3, 6+6, 3+3+3+3, so **no row
ends with a hole**. A block states its own fields; the table's head is hidden
because each block carries its own.

One radius per nesting level: `--radius-block` 18px for a block,
`--radius-inner` 10px for anything inside one, `--radius-pill` for a control.

## 6. Pictures

The studio owns **no photograph of its own work**. Every picture is an open
slot, never a stand-in and never a generated image passed off as delivered work:

- A slot is `[data-slot]` with a `data-alt`, drawn as a block with a caption.
- `index.html` carries the `hallmarkSlots` script, so the owner's files drop in
  with one call and the caption disappears by itself.
- **A generated or library photograph never goes inside a named project's
  block.** The twelve keep an empty frame until the real photographs land.

## 7. Motion

- `transform` and `opacity` only. Never `transition: all`, never animate
  `width`, `height`, `top` or `left`.
- Blocks rise once as they arrive: `.enters` / `.in`, staggered by `--i` at
  `--stagger` 70ms, scoped under `.js` so the page is whole with scripting off.
  `base.css` shows the end state at once under reduced motion, which also caps
  every animation at 0.001ms.
- Hover is part of the system, not decoration: a block lifts 4px and takes a
  jade hairline; a control scales to 0.97 on press; the "explore" line slides
  6px toward the reading direction.
- `cinema.js` stays in the repo and **no page loads it**.

## 8. Controls

- **One filled primary per page**: `.btn.btn-primary`, the jade fill with the
  surface drawn on it. `.btn-nav` is an outlined jade pill. Everything else is
  `.btn.btn-line`. Every control is a pill, 50px (44px in the bar).
- Every interactive element has `:focus-visible`, an `outline`, appearing
  instantly, never animated. Inputs take an inset outline.
- Fields sit on `--color-paper-2` with a `--color-muted` edge at 7.61:1 and a
  10px radius. Constant border width; disabled by `opacity: 0.55` +
  `cursor: not-allowed` + the native attribute together. Every field has a
  `<label for>`, a `name`, the right `type` and `inputmode`.
- Eight states on every control: rest, hover, active, focus-visible, disabled,
  and the on-jade variants.

## 9. The chrome, shared by every page

**Masthead** (`.masthead`): a sticky blurred bar, the wordmark, the nav as quiet
pills, the mode switch and one jade chip. The wordmark SVG is drawn in
`currentColor`, which an `<img>` cannot inherit, so it is filtered instead:
`brightness(0)` makes it black for the light surface, and the dark block adds
`invert(1)` to turn that white. One file serves both, and the rule lives on
`.wordmark-img`, which the footer's image must also carry. Under 60rem the nav
collapses behind `.menu-btn`, whose `aria-expanded` the script keeps true.

**The mode switch** (`.theme-toggle`, `#themeToggle`): one 44px pill on every
page, a moon in light and a sun in dark, `aria-pressed` kept true. The stored
choice is applied by a three-line script in `<head>` **before the first paint**,
so a reader who chose dark never sees the light page flash past; `script.js`
only handles the click. Both icons carry explicit `width` and `height`, because
an unsized inline SVG grows to fill its container.

**Footer**: one block holding the wordmark, the lines and the legal row.

**WhatsApp** (`.wa-float`): one jade pill, `inset-inline-start`, 50px, never
wrapping.

Every page carries, in this order:
`.skip-link` → `.masthead` → `<main id="main">` → `</main>` → `.site-footer` → `.wa-float`.

## 10. What is never touched

- **The SEO.** Every `<title>`, `<meta>`, `<link rel="canonical">`, `hreflang`,
  JSON-LD block and the `<h1>` text. Verified across all 191 pages: 0 changed.
- The sitemaps, `robots.txt`, `llms.txt` and the verification files.
- `assets/logo.svg`, and every client's own mark in `index.html`'s sprite.
- The WhatsApp number `966544668836`, `info@liwa1.com`, `@liwa.ksa`.
- `i18n.js` keys that pages still reference. **Every key exists in both the `ar`
  and the `en` block**: a key present in one only shows Arabic to an English
  reader, and that has happened twice.

## 11. Facts, and what may not be invented

Never a metric, a testimonial, a logo or a case-study count the project did not
already state. The real material is:

- Twelve named clients, in `index.html`'s bento and its sprite.
- Founded 2017, a brand within مجموعة غرين زون, based in الرياض.
- Four service types on the home page, six cities, the service pages' own content.

`UNVERIFIED-CLAIMS.md` lists 55 places that still say "12 years" and "120+
projects", which contradict 2017 and the twelve named projects. The owner's call.

## 12. The gate

Before any page ships:

```
node <hallmark>/scripts/sloplint.mjs <file> --genre modern-minimal --render
```

Zero FAIL. Every REFLEX fixed or waived on the record, in the stamp, as three
`·`-separated fields: `/* Hallmark · waive <gate> · <guard evidence> · <reason> */`.
A Floor finding is never waived.
