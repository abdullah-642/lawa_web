# Liwa Concept Design — Higgsfield build brief
Status: BLOCKED. Higgsfield connector not loaded (checked 7x). Nothing generated, nothing deployed.
This file is the full instruction set to execute the moment the connector responds.

## 0. Execution order (do not reorder)
1. get_preset_instructions  preset: "/website-builder-flow"   -> obey its design contract over this file where they conflict
2. list_website_categories
3. create_website   type: "website"  template: "scroll-scrub"  subdomain: "liwa-concept"
4. STOP. Present shot plan + real credit cost to the user. Wait for approval.
5. Generate. Edit template in place. Never rebuild the scroll engine.
6. deploy_website after every change set.
7. Do NOT publish_website (community feed) unless asked.
8. Open the live URL, review at mobile + desktop widths, fix, then hand over.

## 1. Identity, extracted from the supplied logo
Mark: two vertical slabs, right slab chamfered top, left slab chamfered bottom, a hairline slot between
them -- a gap of light between two walls. That slot is the site's structural motif: it becomes the
hairline rule, the column gap, and the divider between a stage number and its name.

| Role | Decision |
|---|---|
| Latin display | high-contrast Didone. Playfair Display, else Cormorant Garamond |
| Arabic display | editorial Arabic with real stroke contrast. Readex Pro, else Noto Naskh Arabic for long heads |
| Body (both) | IBM Plex Sans Arabic -- neutral, carries Arabic and Latin at one weight |
| Micro-label | Latin grotesque, uppercase, tracking 0.3-0.35em (as "CONCEPT DESIGN") |
| Micro-label, Arabic | same size, same colour, tracking EXACTLY 0 -- tracking severs Arabic joins |
| Ink | charcoal black, near #0a0a0a |
| Paper | off-white, near #faf9f7 |
| Material accent | travertine warm stone. Photography and film only. NEVER as type, NEVER as a fill |
| Punctuation | the logo's period after "Liwa" is reusable as a full stop in display heads |
| Radius | 0 everywhere. Rules only, no cards, no shadows |

Forbidden: purple/blue gradients, repeated rounded cards, stock icon sets, anything template-shaped.

## 2. The scroll film -- "from the drawing to the key"
ONE space, one slow forward dolly, transforming. No people. No text burned in. No cuts.
Chained by last-frame extraction: final frame of shot N is the start image of shot N+1, so the
space never changes -- it only completes.

| # | Shot | Syncs with stage |
|---|---|---|
| 01 | architectural plan lines on off-white paper, flat, no depth, slow push in | 01 Discovery |
| 02 | the same lines standing up as raw structure, bare concrete, no light fixtures | 02 Concept |
| 03 | travertine cladding going on, light strips igniting, ceiling closing | 03 Technical design |
| 04 | the completed spa, faint steam, warm light, same camera position | 04 Execution |

Outputs needed: 4 video shots + 1 start frame + 3 ambience stills (sector heroes).
Credit cost: UNKNOWN until the connector returns the real model list. Do not estimate. Ask, then wait.

## 3. Page content -- use as-is, invent nothing
Founded 2017. Riyadh. A brand within Green Zone Group. Licensed decor + contracting since 2017.
Line: "the exceptional space is not measured by its beauty, but by the precision of its engineering."
Vision: to be the first house in Saudi Arabia joining design creativity with execution mastery.

### Sectors, in this order (salons first -- it is the real specialism)
1. Salons and beauty centres (women's and men's)
2. Spa and wellness: Moroccan baths, steam rooms, sauna, salt caves, ice rooms, massage rooms, nail spa
3. Restaurants, cafes, retail
4. Workplace: executive offices, company HQs, meeting rooms
5. Residential: villas, palaces, majlis

### Method -- stage, name, deliverable
01 Discovery -> requirements record
02 Concept -> concept boards
03 Technical design -> construction drawing package
04 Execution and supervision -> turnkey handover
Stage numerals 01-04 are a visual element, set large, in the Didone.

### Delivered projects -- all Riyadh. Name, type, place, EMPTY image frame.
Alleanza Salon (women's salon) / Mantra Spa & Beauty (spa) / Hamam Alhana (Moroccan bath) /
Spa Alhana (spa) / Oh My Nails (nail spa) / Krasota Nail Salon (nail spa) / Vida Salon (women's salon) /
Rejuv Beauty Salon (women's salon) / December Salon (women's salon) / Khedab (beauty centre) /
Flex (gym) / Lobah Game Company (company HQ)
HARD RULE: never place a generated image inside a named project card. Hairline empty frame until
the client supplies real photographs.

### Coverage
Riyadh, Jeddah, Dammam, Khobar, Makkah, Madinah.

### Contact
WhatsApp 0544668836 (wa.me/966544668836) · info@liwa1.com · Instagram @liwa.ksa

## 4. Routes -- shaped for the migration of 117 service pages + 67 articles
/                         home: film, sectors, method, projects, coverage, contact
/sectors/<sector>/        one page per sector
/projects/
/about/
/contact/
/services/<service>-<city>/   generated from data/services.json  (117, same URLs as today)
/blog/<slug>/                 generated from data/articles.json  (67, same URLs as today)
/en/...                       mirror
Build the route templates now even while the data files are empty, so the migration is a data drop.

## 5. Non-negotiables
- WhatsApp button fixed and visible on every page, including mobile.
- Mobile and slow connections get a light still instead of the film.
- prefers-reduced-motion: reduce is honoured.
- The H1 never waits on the video to render.
- SEO: Arabic title + description per page, LocalBusiness structured data, ar/en hreflang, sitemap.
- No invented numbers, testimonials, awards or staff names.

## 6. Open with the user
- The existing site states "12 years experience" and "120+ projects", which contradicts 2017 and the
  12 named projects. See UNVERIFIED-CLAIMS.md. Do not carry either claim into the new site without
  the user saying so.
