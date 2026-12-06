# Schema migrations

Every renamed or removed section type, block type or setting id, with the JSON it touched.
Content is moved, never dropped.

## 2026-12-06 · main-product buy box → theme blocks (templates/product.json)

The buy box is now built from blocks. Section-defined blocks `overview` and `accordion` no longer exist
(a section can't mix section blocks and theme blocks). Mapping:

| Before (main-product) | After |
|---|---|
| settings.tag, settings.subtitle | block `_product-header` (tag, subtitle, show_price) |
| settings.benefit_1..4 | block `_product-benefits` with child `_list-item` blocks (icon `check-circle`) |
| settings.benefits_link_label, benefits_link | `_product-benefits` link_label, link |
| settings.offer_eyebrow, offer_title, offer_code | block `_offer-card` (+ color_scheme `brand-deep`) |
| `<hr>` between offer and form | block `spacer` (line: true) |
| product-buy form | block `_buy-buttons` (show_payment_terms) |
| settings.assurance_icon, assurance_icon_image, assurance_text | block `_assurance` (icon, icon_image, text) |
| anchor nav | block `_jump-links` |
| block `overview` (title, anchor, feature_1..4 + icons, content) | block `accordion-item` (open: true, jump_link: false) with child `_list-item` blocks |
| block `accordion` (title, anchor, content) | block `accordion-item` (jump_link: true) |
| settings.legal | block `text` (style label-sm, muted) |
| settings.proof_text, proof_link_label, proof_link | removed: all three were empty in product.json. Use an Icon feature or Text block instead. |
| embedded `<sticky-atc>` | new section `sticky-atc` in product.json after `main` |

Block ids kept: overview, facts, knife, nickel, care. Visual diff against baseline: identical at 1440 and 390.

## 2026-12-06 · trust-bar: colour select → `color_scheme`

- templates\index.json:trust style='butter' -> color_scheme='butter'
- templates\product.json:trust style='butter' -> color_scheme='butter'

## 2026-12-06 · hero-split: colour select → `color_scheme`

- templates\index.json:hero tone='everyday' -> color_scheme='brand-deep'

## 2026-12-06 · checklist-split: colour select → `color_scheme`

- templates\product.json:checklist band='surface' -> color_scheme='surface'

## 2026-12-06 · compare-table: colour select → `color_scheme`

- templates\index.json:compare band='none' -> color_scheme='surface'
- templates\product.json:compare band='none' -> color_scheme='surface'

## 2026-12-06 · faq-band: colour select → `color_scheme`

- templates\index.json:faq band='butter-50' -> color_scheme='butter-50'
- templates\product.json:faq band='butter-50' -> color_scheme='butter-50'

## 2026-12-06 · stats-aura: colour select → `color_scheme`

- templates\product.json:stats band='none' -> color_scheme='surface'

## 2026-12-06 · text-reveal: colour select → `color_scheme`

- templates\index.json:statement band='brand-deep' -> color_scheme='brand-deep'

## 2026-12-06 · footer: `bg_color` → `color_scheme`

- sections/footer-group.json:footer bg_color=light -> color_scheme=alt (cream→butter-50, white→surface, forest→brand-deep, ink→ink)
- The optional giant wordmark on dark schemes now uses a 12% light tint instead of brand / brand-deep (off by default).

## 2026-12-06 — main-resource split into one section per template

`sections/main-resource.liquid` (one section switching on `template.name`) is removed. Each template's `main` section
type changes; it had no settings, so no values move. The unused `product` branch is dropped (product.json uses main-product).

| Template | Old type | New type | New settings (defaults keep the old output) |
|---|---|---|---|
| templates/404.json | main-resource | main-404 | — |
| templates/article.json | main-resource | main-article | — |
| templates/blog.json | main-resource | main-blog | articles_per_page (12) |
| templates/cart.json | main-resource | main-cart | — (now `{% form 'cart' %}`) |
| templates/collection.json | main-resource | main-collection | show_description (on), products_per_page (24), enable_filtering (off) |
| templates/list-collections.json | main-resource | main-list-collections | — |
| templates/page.json | main-resource | main-page | — |
| templates/search.json | main-resource | main-search | — (results now paginated, 24) |

Visual check: 1440/390 screenshots identical to before for 404, cart (empty and with items), collection,
list-collections, page, search, search-empty. Blog now shows "No articles yet." (new empty state, intended).
