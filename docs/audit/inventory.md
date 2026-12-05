# Theme inventory (Phase 0)

Branch `refactor/editable-theme`, baseline commit `8318e5f`. Every file below was read line by line.
Columns: **Text** = customer-visible text hardcoded in Liquid/JS (not a setting or locale). **Img/link** = hardcoded
image or link. **Schema** = `{% schema %}` present (n/a for non-section files).

`blocks/` does not exist yet (no theme blocks).

## layout/

| File | Purpose | Text | Img/link | Schema | Issues found |
|---|---|---|---|---|---|
| theme.liquid | Global layout: head, fonts, base.css, header/footer groups, cart drawer, scripts | n | n | n/a | `theme-color` hardcoded `#FCFCFA`; inline `window.RosaeaStrings` script is 13 lines; `product.js` loaded by template name (index/product), not per section |
| password.liquid | Password layout | n | n | n/a | `shop.name` in `<title>` not escaped |

## config/

| File | Purpose | Text | Img/link | Schema | Issues found |
|---|---|---|---|---|---|
| settings_schema.json | Global settings | n | n | y | Only theme info, logo, favicon. No colour schemes, social links, cart or typography settings |
| settings_data.json | Merchant data | n | n | n/a | Empty `Default` preset (no colour schemes to keep) |

## locales/

| File | Purpose | Text | Img/link | Schema | Issues found |
|---|---|---|---|---|---|
| en.default.json | Storefront strings | n | n | n/a | Fine. No `en.default.schema.json`: every schema label is hardcoded English |

## templates/

| File | Purpose | Text | Img/link | Schema | Issues found |
|---|---|---|---|---|---|
| index.json | Homepage: hero, trust, transparency, featured, compare, statement, values, faq | n | links are merchant data | n/a | Fine (content lives in JSON) |
| product.json | PDP: main, trust, why, stats, bento, features, included, checklist, compare, tradeoffs, faq | n | merchant data | n/a | Buy box content sits in fixed `main-product` settings |
| collection.json | Collection | n | n | n/a | Renders `main-resource` (shared switch section) |
| list-collections.json | Collections list | n | n | n/a | as above |
| search.json | Search | n | n | n/a | as above |
| cart.json | Cart page | n | n | n/a | as above |
| page.json | Generic page | n | n | n/a | as above |
| blog.json | Blog | n | n | n/a | as above |
| article.json | Article | n | n | n/a | as above (no articles in store, not screenshotted) |
| 404.json | 404 | n | n | n/a | as above |
| page.styleguide.json | Internal style guide | n | n | n/a | Not assigned to a page |
| password.json | Password page | n | n | n/a | Fine |
| customers/account.json | Classic account | n | n | n/a | Store uses new customer accounts; classic templates unused |
| customers/activate_account.json | Classic | n | n | n/a | as above |
| customers/addresses.json | Classic | n | n | n/a | as above |
| customers/login.json | Classic | n | n | n/a | as above |
| customers/order.json | Classic | n | n | n/a | as above |
| customers/register.json | Classic | n | n | n/a | as above |
| customers/reset_password.json | Classic | n | n | n/a | as above |
| gift_card.liquid | Gift card page (must stay Liquid) | n | n | n/a | `shop.name` not escaped |

## sections/

| File | Purpose | Text | Img/link | Schema | Issues found |
|---|---|---|---|---|---|
| header-group.json | Header section group | n | merchant data | n/a | Fine |
| footer-group.json | Footer section group | n | n | n/a | Fine |
| announcement-bar.liquid | Rotating messages | n | n | y | Colour band hardcoded (`band--brand-deep`); `max_blocks` 2 |
| header.liquid | Logo, menus (link_list), search, cart | n | n | y | No colour setting; no presets (fine in a group) |
| cart-drawer.liquid | AJAX cart drawer | n | n | y | Reads `section.settings.shipping_line` but schema has no settings (dead setting) |
| footer.liquid | Light footer: brand, newsletter, menus, legal | n | n | y | Fine; colour via own select |
| hero-split.liquid | Homepage hero | n | asset fallback | y | Button links default `#`; no padding controls |
| trust-bar.liquid | 3 icon facts | n | n | y | Fine |
| transparency-split.liquid | Copy + checks + image | n | asset fallback | y | Panel band hardcoded `band--alt`; button default `#` |
| featured-product.liquid | Product card with buy form | n | n | y | Fine |
| compare-table.liquid | Us vs them table with per-cell sources | n | n | y | Fine (band `none` value needs mapping to a scheme) |
| text-reveal.liquid | Statement reveal | n | n | y | Fine |
| value-grid.liquid | 4 value cards | **y** (`'Values'` aria fallback) | asset fallback | y | Band hardcoded `band--alt` |
| faq-band.liquid | FAQ + FAQPage JSON-LD | n | n | y | Fine (`| json` used) |
| why-card.liquid | Why we made this panel | n | n | y | Panel band hardcoded `band--brand`; button default `#` |
| image-accordion.liquid | Image + accordion rows | n | asset fallback | y | First row always open (no setting) |
| main-product.liquid | PDP buy box + gallery + sticky ATC | n | n | y | Fixed buy-box order; `benefit_1..4` and `feature_1..4` fixed settings; sticky ATC embedded (no on/off); proof arrow `→` literal |
| whats-included.liquid | Tabs of included items | n | n | y | Fixed `row_1..4` per tab |
| checklist-split.liquid | Checklist + image | n | asset fallback | y | Fine |
| feature-bento.liquid | 3 photo tiles | n | asset fallback | y | Band hardcoded `band--butter` |
| feature-overlay.liquid | Image with overlay panel | n | asset fallback | y | Not used in any template |
| feature-band.liquid | Feature list on colour field | n | n | y | Icon list duplicated in several schemas |
| stats-aura.liquid | Stat cards (WebGL) | n | n | y | Eyebrow alone never renders (condition bug) |
| main-resource.liquid | ONE section for collection, list-collections, search, cart, page, blog, article, 404 | n | n | y (no settings) | Multiple responsibilities in one file; collection/search are text links only |
| main-customer.liquid | Classic account pages | n | n | y | Fine ({% form %} used) |
| main-password.liquid | Password page | n | n | y | `shop.name`, `shop.password_message` not escaped |
| styleguide.liquid | Internal dev page | y (by design) | n | y | Colour hex list stale vs tokens; dev only, noindex |

## snippets/

| File | Purpose | Text | Img/link | Schema | Issues found |
|---|---|---|---|---|---|
| css-variables.liquid | DESIGN.md tokens + @font-face | n | n | n/a | Tokens as raw hex (no scheme output) |
| meta-tags.liquid | OG/Twitter tags | n | n | n/a | `og:site_name` not escaped; home has no meta description |
| price.liquid | Price + compare-at | n | n | n/a | Fine |
| product-buy.liquid | Variant pills + ATC form | n | n | n/a | Fine (`| json`) |
| product-gallery.liquid | Gallery track + thumbs | n | n | n/a | Fine |
| offer-card.liquid | Code card | n | n | n/a | Band hardcoded `band--brand-deep` |
| slot-image.liquid | Image helper | n | theme-asset fallback | n/a | Raw `<img>` + dimensions hardcoded per filename for theme assets |
| icon.liquid | SVG icon set | n | n | n/a | Fine |
| compare-cell.liquid | Comparison cell | n | n | n/a | Fine |

## assets/

| File | Purpose | Text | Img/link | Schema | Issues found |
|---|---|---|---|---|---|
| base.css (1387 lines) | All styles | n | n | n/a | Values come from tokens (3 `#000` mixes for hover); one file for every section (no per-section CSS) |
| global.js (210) | Announcement, header/menu, cart drawer, tabs, copy code | y (fallback 'Copied', 'Copy') | n | n/a | Several unrelated components in one file; header code runs once (breaks after editor reloads); `customElements.define` unguarded |
| product.js (145) | product-form, media-gallery, sticky-atc | n | n | n/a | Unguarded defines; loaded by template, not per section |
| text-reveal.js (75) | Statement reveal | n | n | n/a | Fine |
| stats-aura.js (286) | WebGL stat cards | n | n | n/a | Fine (reduced motion, lazy GL) |
| compare-table.js (15) | Row toggles | n | n | n/a | Fine |
| inter-var.woff2, newsreader-400.woff2 | Theme fonts | n/a | n/a | n/a | Fine |
| rosaea-board/chop/hands/herbs/kitchen/pan/prep/table.jpg | Lifestyle photos used as fallbacks | n/a | n/a | n/a | 115–379 KB each; can't be image_picker defaults (would need upload to Files) |

## Repo / security baseline

- `git log -p` scan: 0 hits for `shpat_`/`shpss_`; `password|token` hits are form markup and CSS token comments only.
- `.env` is gitignored and untracked; `.env.example` holds keys only.
