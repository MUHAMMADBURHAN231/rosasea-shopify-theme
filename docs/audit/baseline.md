# Baseline audit (before the editable-theme refactor)

Date: 2026-12-06 · Branch: `refactor/editable-theme` @ `8318e5f` (visual work carried from `feat/REQ-024-homepage-polish`) · Dev theme via `shopify theme dev` (http://127.0.0.1:9292, store proxy).

## Theme check
`shopify theme check --fail-level error`: **61 files inspected, 0 offenses.**

## Screenshots
`docs/screenshots/baseline/<template>-<1440|390>.png`, full page, reduced motion, transitions off, sticky header static, Shop Pay widgets hidden.
Captured twice and pixel-diffed: **22 of 22 identical**, so the capture is deterministic and later diffs are real changes.

| Template | URL | 1440 height | 390 height |
|---|---|---|---|
| index | `/` | 5089 | 6764 |
| product | `/products/safeprep%E2%84%A2-304-stainless-steel-cutting-board` | 8920 | 11593 |
| collection | `/collections/all` | 955 | 1356 |
| list-collections | `/collections` | 1027 | 1404 |
| page | `/pages/contact` | 2311 | 3049 |
| cart (empty) | `/cart` | 991 | 1368 |
| cart (1 item) | `/cart` after `/cart/add.js` | 1264 | 1641 |
| search | `/search?q=board` | 1023 | 1400 |
| search (no results) | `/search?q=zzzz` | 1023 | 1400 |
| 404 | `/nope-404` | 991 | 1368 |
| blog | `/blogs/news` (no articles) | 900 | 1272 |

**Not captured:** `article` (the store has no blog articles), `page.styleguide` (no page uses it), `password` (store not password-protected in preview), `customers/*` (`/account/login` returns 404: the store uses new customer accounts), `gift_card.liquid` (needs a real gift card URL).

## Lighthouse (mobile, Lighthouse CLI, headless Chrome, against the dev proxy)
| Page | Perf | A11y | Best practices | SEO | LCP | CLS | TBT | FCP |
|---|---|---|---|---|---|---|---|---|
| Home | 85 | 100 | 57 | 92 | 3.6 s | 0.001 | 80 ms | 2.3 s |
| Product | 83 | 100 | 57 | 100 | 3.7 s | 0.001 | 120 ms | 2.5 s |

Notes:
- The dev proxy is plain http on localhost and adds latency, so LCP/FCP here run high compared with the real storefront. Best-practices failures are `is-on-https`, `third-party-cookies`, `errors-in-console` (CORS/CSP noise from the proxy and shop.app) and `inspector-issues`. All come from the dev environment, not theme code.
- SEO (home): **`meta-description` missing.** This is a real issue: the homepage has no meta description (store description empty / not set in `meta-tags`).
- **Product perf 83 is under the ≥85 budget.**
- JS transferred: about 418 KB (home) and 432 KB (product) in total. Theme-owned JS is small: `global.js` 9.0 KB, `product.js` 7.0 KB, `text-reveal.js` 2.7 KB, `compare-table.js` 1.0 KB, `stats-aura.js` 10.3 KB (product). The rest is Shopify platform JS (storefront, trekkie/shop events, preview bar, Shop Pay).
- Fonts: theme loads 2 files (Newsreader 400, Inter var). Shop Pay installments loads 3 GT Standard files (~190 KB) of its own.
- Images: about 294 KB transferred on first load.

Raw reports: scratchpad `lh-base-home.json`, `lh-base-product.json` (not committed).

## axe-core (wcag2a, wcag2aa, wcag21aa, wcag22aa, best-practice) at 1440 and 390
| Template | 1440 | 390 |
|---|---|---|
| index, product, collection, list-collections, cart, search, 404, blog | 0 | 0 |
| page (`/pages/contact`) | 2 rules (serious) | 2 rules (serious) |

Contact page violations come from the **page body content in Shopify admin**, not theme code:
- `link-name` ×3: icon-only social/WhatsApp links with no text.
- `color-contrast` ×1: a span in the page body.

The fix is in admin page content (owner action) or by moving contact details into a section.
