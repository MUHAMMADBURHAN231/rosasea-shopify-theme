---
version: alpha
name: Rosaea Editorial Kitchen
description: >
  Design system for rosaea.com, a plastic-free food-prep store on Shopify. Modelled on the
  layout system and section patterns of carawayhome.com (measured from the live site, Dec 2026)
  with Rosaea's own colours, free fonts, imagery and copy. Calm, editorial, photography-led.
colors:
  primary: "#1F3438"          # ink: all body text, headings, dark buttons
  on-primary: "#FCFCFA"
  surface: "#FCFCFA"          # page background (warm off-white, never pure #FFF)
  surface-alt: "#F4F3EC"      # stone band: footer, transparency band, FAQ band
  surface-butter: "#F5F2EA"   # muted warm feature band
  surface-butter-50: "#FAF8F3" # light FAQ band tint
  surface-mint: "#E7EBE7"     # soft sage tile background inside bento grids
  sand: "#E5DAC2"             # secondary pill button background
  brand: "#4F6B58"            # Rosaea sage: split-panel backgrounds, eyebrow tags
  brand-deep: "#2F4A3E"       # announcement bar and dark split panels
  on-brand: "#FCFCFA"
  action: "#EDB23A"           # Add to Cart ONLY (high-visibility amber)
  on-action: "#1F3438"
  seasonal: "#5C2433"         # wine contrast for homepage benefits and optional campaign heroes
  sale: "#B3261E"             # sale price, "Save $x" pill, badge circles
  on-sale: "#FCFCFA"
  muted: "#5C6B6E"            # secondary text, review counts, captions
  hairline: "#D9D6CC"         # dividers, accordion rules, card borders
  skeleton: "#F2F2F0"         # loading placeholders
  error: "#B3261E"
  success: "#2E7D4F"
typography:
  display-xl:                 # homepage hero H1, "Customer Reviews" heading
    fontFamily: Newsreader
    fontSize: 58px
    fontWeight: 400
    lineHeight: 66px
    letterSpacing: -0.02em
  display-lg:                 # split-card headline ("Why we made this" title)
    fontFamily: Newsreader
    fontSize: 44px
    fontWeight: 400
    lineHeight: 52px
  headline-lg:                # band headings ("Everyday boards, elevated")
    fontFamily: Newsreader
    fontSize: 34px
    fontWeight: 400
    lineHeight: 42px
  headline-md:                # standard section H2
    fontFamily: Newsreader
    fontSize: 30px
    fontWeight: 400
    lineHeight: 38px
  headline-sm:                # PDP product title, footer column heads (16px there)
    fontFamily: Newsreader
    fontSize: 26px
    fontWeight: 400
    lineHeight: 34px
  title-md:                   # FAQ questions, card titles
    fontFamily: Inter
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-sm:                    # PDP description, card copy, footer links
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-md:                   # buttons, nav items, accordion titles
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  label-sm:                   # legal microcopy, badge text, review counts
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  eyebrow:                    # small caps line above hero/section titles
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.12em
rounded:
  none: 0px                   # full-bleed images, split panels, bands
  xs: 4px                     # small tags ("LIMITED", "NEW"), checkbox
  sm: 8px                     # product cards, image tiles, bento tiles, contained split card
  lg: 24px                    # all buttons and inputs (pill at 48px height)
  full: 9999px                # badge circles, swatches, circular category images
spacing:
  base: 8px
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section-y-desktop: 72px
  section-y-mobile: 48px
  container-narrow: 720px     # editorial rails, FAQ, product rails (Caraway's centred column)
  container-wide: 1200px      # PDP gallery + buy box, footer
  gutter-desktop: 24px
  gutter-mobile: 16px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    timingFunction: ease-in
components:
  button-primary:             # dark CTA ("Shop the board", "See the lab report")
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.lg}"
    padding: 12px 32px
    height: 48px
  button-secondary:           # sand pill on coloured panels
    backgroundColor: "{colors.sand}"
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.lg}"
    padding: 12px 32px
    height: 48px
  button-atc:                 # Add to Cart, full width of buy box
    backgroundColor: "{colors.action}"
    textColor: "{colors.on-action}"
    typography: "{typography.label-md}"
    rounded: "{rounded.lg}"
    height: 48px
  pill-save:
    backgroundColor: "{colors.sale}"
    textColor: "{colors.on-sale}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.xs}"
    padding: 2px 6px
  badge-circle:               # "Up to 20% off", "304 steel", "Bundle of the season"
    backgroundColor: "{colors.sale}"
    textColor: "{colors.on-sale}"
    rounded: "{rounded.full}"
    size: 104px
  tag-eyebrow:                # outlined tag on dark panel ("WHY WE MADE THIS")
    textColor: "{colors.on-brand}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.xs}"
    padding: 4px 6px
  input-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
    height: 44px
    padding: 0 16px
  search-pill:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.muted}"
    rounded: "{rounded.lg}"
    height: 32px
  product-card:
    backgroundColor: "{colors.skeleton}"
    rounded: "{rounded.sm}"
  accordion-row:
    textColor: "{colors.primary}"
    typography: "{typography.label-md}"
    padding: 16px 0
  offer-card:                 # PDP offer / code card (replaces the old promo card)
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    eyebrowColor: "{colors.sand}"
    rounded: "{rounded.sm}"
    padding: 16px 24px
  offer-code:                 # code box + Copy button inside the offer card
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    buttonBackground: "{colors.sand}"
    rounded: "{rounded.xs}"
    height: 48px
  overlay-panel:              # translucent panel over a full-bleed photo
    backgroundColor: "rgb(252 252 250 / 0.86)"   # surface at 86%
    backdropBlur: 16px
    rounded: "{rounded.sm}"
    padding: 32px
---

# Rosaea Editorial Kitchen — DESIGN.md

## Overview

Rosaea sells plastic-free food-prep products. The site must feel like a calm, premium
kitchen magazine that happens to sell things, not like a dropshipping template.

The system is modelled on carawayhome.com. These traits make that site work, and every page here
must keep them:

1. **Photography does the work.** Every section above the footer has a real photo or video:
   full-bleed hero images, a split panel (colour block + photo), image tiles. Text-only sections are the exception.
2. **Two type voices.** A light editorial serif (weight 400, never bold) for headings and a
   neutral sans for everything functional. No bold serif headlines anywhere.
3. **Warm off-white canvas, colour arrives in bands.** The page is `surface`; full-width
   bands of `surface-alt`, muted `surface-butter`, `brand`, `brand-deep` or wine mark section changes.
4. **Narrow centred content column.** Editorial content sits in a ~720px centred column, while
   images and bands run full width. Most of the "premium" feel comes from this contrast.
5. **Pill buttons, one loud colour.** Every button is a 48px pill. Amber (`action`) appears
   only on Add to Cart. Everything else is ink, sand or sage.
6. **Proof as a design element.** Checklists with tick icons, a "See lab results" link, and
   test facts set in calm type. Trust is styled, never shouted.

Do not reuse anything from the Horizon theme. This file is the only design source.

## Colors

- `primary` (#1F3438, deep teal-ink) is the text colour on light surfaces. Never use pure black.
- `surface` (#FCFCFA) is the page. `surface-alt` (#F4F3EC) is used for footer and transparency
  bands. Muted `surface-butter` (#F5F2EA) and `surface-butter-50` (#FAF8F3) add quiet warmth to
  PDP feature and FAQ bands.
- `brand` (#4F6B58, sage) fills split-panel colour blocks and the "Why we made this" card.
  `brand-deep` (#2F4A3E) is for the announcement bar and dark split panels, with `on-brand` text.
- `seasonal` (#5C2433) is the wine contrast band for homepage benefits and optional campaign heroes.
- `action` (#EDB23A) is reserved for Add to Cart and the sticky ATC. Nothing else may use it.
- `sale` (#B3261E) is only for sale price, the "Save $x" pill and badge circles.
- `sand` (#E5DAC2) is the secondary button background, mainly on coloured panels.
- Contrast (checked): on-brand/brand 5.7:1, on-brand/brand-deep 9.4:1, ink/action 6.9:1,
  white/sale 6.4:1, muted/surface 5.4:1. All pairs pass WCAG 2.2 AA. Any new pair must reach 4.5:1.

## Typography

- Display/headings: **Newsreader** (Google Fonts, OFL) at weight 400. Self-host WOFF2 in
  `assets/`, `font-display: swap`, preload only the hero weight.
- UI/body: **Inter** (variable, OFL) at weights 400 and 500 only.
- Max 2 families and 3 font files on first view.
- Sentence case for headings on Rosaea ("Prep without the plastic"). Use title case only for
  product names.
- The eyebrow (`eyebrow`, 12/16, uppercase, 0.12em tracking) sits directly above hero and split-card titles.
- Mobile scale: display-xl → 36/42, display-lg → 30/38, headline-lg → 28/36,
  headline-md → 24/32, headline-sm → 22/30. Body sizes do not change.
- Prices: `body-md` weight 500. Compare-at price uses `muted` with strikethrough, and sale price uses `sale`.

## Layout

- **Breakpoints:** mobile <750px, tablet 750–989px, desktop ≥990px. Design mobile first.
- **Containers:** `container-narrow` (720px) for rails, FAQ, value grids and section headers.
  `container-wide` (1200px) for the PDP main area and footer. Bands and hero images are full bleed.
- **Section rhythm:** `section-y-desktop` 72px top and bottom (48px on mobile). Never stack two
  sections with the same background without a hairline or a band change between them.
- **Grids:**
  - Product rail: 4 columns desktop, horizontal scroll with 1.2 visible cards on mobile.
  - Value grid: 4 columns desktop, 2 on tablet, 1 on mobile.
  - Split panel: 50/50 desktop, stacked on mobile (image first).
  - Bento: 1 tall tile left + 2 stacked tiles right, gap 16px. Stacked on mobile.
  - Category tiles: 3–4 full-bleed tiles in a row, with a label bar under each.
- **Header:** 3 rows, each sticky with the one above it. Announcement bar 28px tall → main
  bar 44px (utility links left, logo centred, search pill + cart right) → category bar 34px with
  centred links. On mobile: announcement bar → logo, hamburger, cart, with search under the
  menu icon.

## Elevation & Depth

Flat. There are no drop shadows on cards or buttons. Depth comes from colour bands, hairline
borders (`hairline`, 1px) and photography. Exceptions: the cart drawer and modals get
`0 8px 32px rgba(31,52,56,0.16)` plus a 40% ink backdrop.

## Shapes

- Full-bleed images and split panels: `rounded.none`.
- Contained split card (PDP "Why we made this"), product cards and bento tiles: `rounded.sm`.
- Buttons and inputs: `rounded.lg` (pill).
- Badge circles, colour swatches and circular category images: `rounded.full`.
- Arrow glyph "→" follows every text CTA ("Shop the board →", "See lab results →").

## Motion & Micro-interaction

- Hover on a button: background darkens 6% (`state-change`). Hover on a link: underline offset 3px.
- Product card hover (desktop): swaps to the second image (`state-change`).
- Accordions: height animation using `surface-enter`/`surface-exit`. The +/− icon rotates.
- Sticky ATC bar: slides down from under the header when the main ATC leaves the viewport.
- Carousels: snap scrolling with arrow buttons. No auto-advance except the announcement bar (5s).
- Respect `prefers-reduced-motion`: disable all transitions and video autoplay.
- Background video autoplays muted, inline and looped, with visible pause and mute buttons
  (bottom right).

## Voice & Content Strategy

Calm, specific, science-literate. Short sentences. Use claims only from `docs/CLAIMS_REGISTER.md`.
Banned: "toxin-free", "microplastic-free" (absolute), "medical-grade", "FDA-approved",
"antibacterial", "knife-safe", "zero leaching", fake countdowns and fake scarcity.
Never render internal notes (REQ-x, OQ-x, "only if verified", TODO, brackets) on the page.
If content for a section is missing, the section does not render.

## Components

- **Announcement bar:** `brand-deep` background, `label-sm` in `on-brand`, centred. Up to 2 rotating
  messages with small arrows left and right. Optional: a free-shipping progress indicator.
- **Header main bar:** logo wordmark centred (Newsreader 28px or an SVG logo). Left side has utility
  links in `label-sm` uppercase (About, Reviews, Lab reports, Our standard). Right side has the
  `search-pill` (rotating placeholder: "Search for… cutting board") and a cart icon with a count.
- **Category bar:** centred `label-md` links with chevrons that open a mega menu (image tiles plus
  link list). A "NEW" tag (`rounded.xs`, amber background) is allowed on one item.
- **Hero split:** left 5/12 is a colour panel with eyebrow, `display-xl` headline (2–4 short
  lines), 2 pill CTAs ending in "→" (sand secondary + primary) and an optional small link under
  them (offer terms). Panel is a setting: Everyday (`brand-deep`, default), Sage (`brand`), Ink
  (`primary`) or Seasonal (`seasonal`, campaign only). No decorative dots. Right 7/12 is a
  full-bleed photo that covers the column, with an optional `badge-circle` top right. On mobile
  the photo goes on top.
- **Trust bar:** its own full-width band that must differ in colour from the sections above
  and below it: wine on the homepage (under a green hero), `surface-butter` on the PDP.
  3 items in equal columns on desktop, each a 32px line icon (or uploaded square icon) + `body-md` text.
  On mobile, use three compact, left-aligned rows with the icon beside the text.
- **Category tiles:** full-bleed row of 3–4 square photos, each with a `badge-circle` (optional)
  and a label bar beneath it ("Shop cutting boards" in `headline-sm`).
- **Product rail:** section header with tabs (e.g. "Best sellers / New") as underlined text
  links. Cards have a square image on `skeleton`, title (`body-md` 500), rating stars + (4.8)
  in `muted`, price, swatches row, a one-line description (`label-sm`) and a "Quick shop →" link.
- **Transparency split:** 50/50 full-bleed. Lifestyle photo left, `surface-alt` panel right with
  `headline-md` title, 2 short paragraphs (one with an underlined link to the lab-report page),
  a 3-item checklist (filled ink circle-check icon + `body-sm`), and a `button-primary`.
- **Featured product (mini-PDP):** inside `container-wide` (Caraway's column measures ~1160px).
  Gallery with arrows and a thumbnail strip on the left, optional `badge-circle` top left. On the
  right: `sand` tag chip (uppercase `label-sm`), `headline-md` title, subtitle, and the price
  block aligned right on the same row (compare-at, sale, "Save $x" pill), then a hairline,
  "Select {option}: {value}" pills (sizes), optional note (ship date only when real), ATC, a
  centred instalments line and a centred underlined "View full details" link. Stars only with
  real reviews.
- **UGC video rail:** left column has a `label-sm` follower count + handle and a `headline-md`
  title with arrows. Right side shows 9:16 video cards with a play icon, a name chip at the
  bottom and a "Shop [product] →" link underneath.
- **Value grid (story grid):** `container-wide` on a `surface-alt` band. Centred `headline-md`
  title and an intro line, then 4 columns. Each has a photo (`rounded.sm`), a `title-md` heading,
  3–4 lines of `body-md` and an optional underlined link.
- **Full-bleed video band:** 16:9 desktop / 4:5 mobile, with pause and mute controls.
- **Footer:** `surface-alt`. A 5-column grid: newsletter (gift icon + `headline-sm` title, copy,
  `input-pill` with round arrow submit, consent checkbox), then Shop / Company / Help / Contact
  link columns (`headline-sm` 16px heads, `body-sm` links, 12px row gap). Bottom row: shipping
  disclaimer, legal links separated by "•", social icons and © line.
- **PDP buy box:** breadcrumb (`label-sm`) above the gallery. Gallery is 1 large image + arrows,
  with a thumbnail strip underneath (active thumb underlined). Buy box order: `sand` tag chip →
  `headline-sm` title + subtitle with the price block aligned right on the same row (desktop) →
  rating (real reviews only) → up to 4 benefit points (sage filled check-circle + `body-md`) and an
  underlined "Material facts →" link → offer card → hairline → "Select {option}: {value}" variant tiles (2 equal columns,
  `rounded.sm`, active has a 2px ink border) → colour/finish
  swatch → ATC → instalments line → reassurance box (`surface-mint`, `rounded.sm`, 48px line icon +
  `body-md` text with one bold phrase; guarantee or delivery wording only once approved) →
  (offer card = `offer-card`: ink panel, `sand` uppercase eyebrow, `body-md` 500 title; with a code
  it adds an `offer-code` box + "Copy" button on the right, stacked below on mobile; only a live
  code that applies to the product) → "Don't forget these"
  add-on rows (checkbox, thumb, name + "Details ↗" pill, one-line desc, compare/sale price) →
  "Third-party tested • See lab results" line with icon → accordions (Overview open by default,
  with a 2×2 icon-feature grid of line icons + underlined links, then description) → legal
  microcopy in `label-sm`.
- **Anchor nav (PDP):** between the offer card and the accordions, a `label-sm` "Jump to" line
  and a row of hairline pill links (32px tall, `label-sm`), one per accordion with an anchor.
  Following a link opens that accordion.
- **Sticky ATC bar:** under the header, `surface` background with a bottom hairline. Shows the
  title + stars on the left, the selected swatch + name in the middle, and price + ATC pill on the right.
- **"Why we made this" card:** contained `rounded.sm` split card inside `container-wide` (as on
  Caraway), with a `brand` panel on the left (outlined `tag-eyebrow`, `display-lg` title, `body-md`
  copy, `button-secondary` ending in "→") and a cover photo on the right.
- **Feature bento:** `surface-butter` band with a left-aligned `headline-lg` title and intro line.
  Tiles are `surface` cards (`rounded.sm`): the photo runs edge to edge at the top and the caption
  sits bottom-left in `body-md`. The main tile spans two rows. A comparison photo can carry two
  `surface` label chips (left / right) across its top.
- **Checklist + image:** `headline-lg` title, uppercase `eyebrow` sub-heading, `body-md` copy, then
  a 2-column check list (sage line check + `body-md`) and an optional underlined link; photo
  (4:3, `rounded.sm`) on the other side. Stacks on mobile.
- **Feature overlay:** full-bleed photo with an `overlay-panel` (surface at 86% + blur) on the
  right or left: sage `eyebrow`, `headline-lg` title, intro line, then a bordered list of up to 3
  standout features (a serif stat like "304" or a 32px line icon on the left, uppercase
  `label-md` text on the right, hairlines between) and an optional button. On mobile the photo
  sits on top (4:3) and the panel overlaps its bottom edge.
- **What's included tabs:** a row of small product thumbnails with labels acting as tabs (active
  tab underlined across). Below: accordion list on the left, image on the right, specs line and
  a "Weight & dimensions →" link. Tabs use a 72px square thumbnail above the label. Only real items get a tab
  (Care kit waits on OQ-4, Packaging on OQ-1).
- **Image + accordion:** image left, `headline-md` title + accordion right (first item open).
- **FAQ band:** `surface-butter` at 50% tint (`#FAF8F3`). Title on the left (`headline-md`, 2
  lines), accordion on the right with `title-md` questions and hairline rules.
- **Circular category carousel:** centred `headline-md` title with arrows on the right. Circles
  (`rounded.full`) show the product on `skeleton`, with a "Shop X →" caption.
- **Reviews:** centred `display-xl` "Customer reviews". Left: big rating number + stars + "Based
  on N reviews" + a 5→1 histogram. Right: horizontal strip of photo reviews, then the review list.
  The entire block is hidden when there are fewer than 3 real reviews.
- **Cart drawer:** right side, 420px wide (full width on mobile). Free-shipping progress line,
  line items, one add-on row, subtotal, ATC-styled checkout button, and payment icons.
- **Email modal:** split modal (brand panel with form + photo). It opens after 15s or 50%
  scroll, only once per 14 days, and never on the PDP before the visitor has scrolled.

## Page Blueprints

Build sections in exactly this order. Sections marked (skip) on Caraway are intentionally
left out of Rosaea.

### Homepage
1. Announcement bar
2. Header (main bar + category bar)
3. Hero split
4. Trust bar (wine)
5. Category tiles — "Shop by use": Raw meat & fish, Everyday chopping, Bundles, Care
   (render only once there are ≥3 real destinations; otherwise skip)
6. Product rail with tabs (render only with ≥4 products; otherwise use Featured product)
7. Transparency split ("Transparency is our standard" pattern, using Rosaea's lab report)
8. Featured product (mini-PDP) for the SafePrep board
9. UGC video rail (render only with real creator videos)
10. Value grid (4 items: plastic-free surface, documented materials, honest trade-offs, 100-day guarantee)
11. Full-bleed video band (real kitchen footage)
12. Footer
- (skip) Tiered "Buy more, save more" discount grid. It's holiday promo clutter and wrong for a 1–3 SKU store.
- (skip) Quiz link, "Join our fight" link, coffee-maker NEW badge, chat bubble.

### Product page (SafePrep)
1. Announcement bar + header
2. Breadcrumb + gallery + buy box
3. Sticky ATC bar (appears on scroll)
4. Trust bar (butter)
5. "Why we made this" card: plastic boards shed particles, here's the alternative
6. Feature bento: hero tile shows **steel vs knife-scored plastic** side by side; small tiles
   cover the non-porous surface and the feet/grip detail
7. Feature overlay: "Documented, not just claimed." with 3 standout features
8. What's included tabs (Board / Care kit / Packaging)
9. Checklist + image: material facts in plain language
10. Image + accordion: "Honest trade-offs" (knife wear, nickel note, weight, noise)
11. Comparison table: plastic / wood / titanium / Rosaea in a simple 5-column table on `surface`,
   with a hairline on each row and a check/cross/text value in each cell
12. FAQ band
13. Reviews (hidden if <3)
14. Pairs well with rail (hidden if <2 other products)
15. Footer
- (skip) "Kitchenware with high standards" circular category carousel until there are ≥5 categories.

### Collection, Lab Reports, About, FAQ, Shipping pages
These reuse the same components: a short hero split or a `headline-lg` header on `surface-alt`,
then rails, value grids, accordions and the transparency split. Do not create new component
types without adding them to this file first.

## Image Slots

Every image slot has a fixed aspect ratio. If an image is missing, render a neutral `skeleton`
box with the slot name in `label-sm` (dev only) and hide the section in production.
Never draw products with CSS or SVG.

| Slot | Ratio desktop / mobile | Content |
|---|---|---|
| hero-split | 4:3 / 4:5 | Board in a real kitchen, natural light, food on board |
| category-tile | 1:1 | One use case per tile |
| product-card | 1:1 on skeleton bg | Clean product cut-out |
| transparency | 3:4 | Hands holding board or lab report |
| pdp-gallery | 1:1 | 6–10: hero, both faces, underside/feet, scale, knife marks, packaging |
| why-card | 1:1 | Styled flat-lay with board |
| bento-main | 4:5 | Steel vs scored plastic comparison |
| value-grid | 1:1 | Lifestyle, one per value |
| ugc | 9:16 | Real creator video |
| video-band | 16:9 / 4:5 | Kitchen footage, muted loop |

## Do's and Don'ts

**Do**
- Use real photography in every section, and keep images ≥1600px wide for full-bleed slots.
- Keep headings in the light serif at weight 400, with generous line-height.
- Keep content in the 720px column and let images and bands run full width.
- Use amber only for Add to Cart.
- Hide sections with missing data.
- Use `image_url` + `image_tag` with `widths` and `sizes` and explicit width/height. The hero
  image gets `fetchpriority="high"`; everything else is lazy-loaded.
- Test at 390px and 1440px against the reference screenshots in `docs/reference/`.

**Don't**
- Don't use stat cards with big numbers ("304 / 100 days / Tracked") as design filler.
- Don't use bold serif headlines, gradients, glassmorphism, drop shadows on cards, or emoji in UI.
- Don't draw fake products, arches or CSS shapes in place of photos.
- Don't put more than one red/amber colour block next to another.
- Don't copy Caraway's text, photos, logo or fonts (Inferi/Saans are licensed). Copy the system only.
- Don't print internal notes, placeholders or "[brackets]" anywhere a customer can see.
