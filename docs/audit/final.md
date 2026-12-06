# Final audit (Phase 3): refactor + REQ-040 product page additions

Date: 2026-12-06 · Branch `feat/REQ-040-reviews` @ `5f3b865` (includes `refactor/editable-theme`) · Compared with
docs/audit/baseline.md (`8318e5f`). Dev theme via `shopify theme dev`, store proxy at http://127.0.0.1:9292.
Measured with the **committed** state: no review data, so the rating and reviews slider are hidden.

Raw evidence: `docs/audit/checks/2026-12-06/final/` (theme-check.txt, pixel-diff.txt, lighthouse.txt, axe-*.txt) and
`docs/screenshots/final/` (22 screenshots, same capture method as the baseline).

## Theme check
`shopify theme check --fail-level error`: **96 files inspected, 0 offenses** (baseline: 61 files, 0).

## Static checks (repo)
| Check | Result |
|---|---|
| JSON templates and section groups reference existing section files | all resolve |
| Schema `t:` keys present in en.default.schema.json (sections, blocks, settings_schema) | 0 missing |
| Storefront `'key' \| t` lookups present in en.default.json | 139 lookups, 0 missing |
| Sections without presets | `cart-drawer`, `styleguide` (intended: drawer is layout, styleguide is internal) |
| Placeholder / bracket / lorem text in sections, blocks, snippets, templates | none |
| `target="_blank"` without `noopener` | none |
| `innerHTML` / `eval` in assets/*.js | none |
| `<script>` in layout/theme.liquid | none |
| Shopify tokens (`shpat_`, `shpss_`, `shpca_`) in full git history | 0 |
| Sample reviews in committed files | none |

## Visual diff against the baseline (1440 and 390, 22 screenshots)
| Template | Result | Cause |
|---|---|---|
| 404, cart (empty), list-collections, page, search (no results) | identical (10 of 22 shots) | — |
| home, collection, cart (1 item), search | small text boxes changed; collection at 390 is 24px shorter | Product title changed in Shopify admin to "SafePrep™ Plastic-Free Cutting Board" (shorter, fits one line). Not a theme change. |
| blog | +19px: "No articles yet." | New empty state from the template split (intended) |
| product | 8920 → 9700 (1440), 11593 → 12477 (390) | Intended: shipping/returns links under Add to cart, scrolling text band, "Wood or steel?" comparison. Rating and slider stay hidden with no review data. |

Product page checked in the browser at 1440 and 390: rating and slider absent (no data), scrolling band present,
policy links go to /pages/shipping-policy and /pages/refund-policy, no bracket or placeholder text, no horizontal overflow.

## axe-core (wcag2a, wcag2aa, wcag21aa, wcag22aa, best-practice) at 1440 and 390
| Template | Baseline | Final |
|---|---|---|
| index, product, collection, list-collections, cart, search, 404, blog | 0 | **0** |
| page (`/pages/contact`) | 2 rules | 2 rules, unchanged: `link-name` ×3 (icon-only social/WhatsApp links) and `color-contrast` ×1, both in the page body written in Shopify admin, not theme code |

With sample review data (earlier, docs/audit/checks/2026-12-06/axe-product.txt): product 0 violations at 1440 and 390.

## Lighthouse (mobile, Lighthouse 12.3.0, same settings as the baseline)
| Page | Run | Perf | A11y | BP | SEO | LCP | CLS | TBT | DOM |
|---|---|---|---|---|---|---|---|---|---|
| Home | baseline | 85 | 100 | 57 | 92 | 3.6 s | 0.001 | 76 ms | 673 |
| Home | final ×3 | 63–69 | 100 | 57 | 92 | 3.9–4.2 s | 0 | 480–855 ms | 690 |
| Product | baseline | 83 | 100 | 57 | 100 | 3.7 s | 0.001 | 120 ms | 928 |
| Product | final ×3 | 64–78 | 100 | 57 | 100 | 3.3–4.3 s | 0.001 | 119–609 ms | 1233 |

**The final performance scores are lower, and the comparison is not like for like.** What was measured:

- **The machine was about twice as slow during the final runs.** The home page markup is unchanged apart from the
  product title (+17 DOM nodes), yet every main-thread category doubled, including HTML parsing (35 → ~70 ms). Shopify's
  own `perf-kit` script, which the theme does not control, used 183–196 ms of CPU in the baseline and 393–652 ms in
  most final runs. In the one product run where it was back to 205 ms, TBT matched the baseline (119 vs 120 ms).
- **A/B test in the same conditions:** product page with the two new sections (scrolling band, wood comparison)
  switched off vs on, three alternating runs each. Median performance 71 (off) vs 70 (on); median LCP 3.5 s vs 3.6 s.
  The new sections make no difference above run-to-run noise (62–75 in both variants). They add 253 DOM nodes.
- Theme JavaScript on the product page: 11 deferred files, about 31 KB transferred. Each is under Lighthouse's
  per-script CPU reporting threshold. Most main-thread time comes from Shopify platform scripts (perf-kit, web pixels
  manager, shop-js) and the dev proxy.
- Accessibility 100, SEO and best practices unchanged. CLS improved from 0.001 to 0.

**Budgets (AGENTS.md: Lighthouse mobile ≥85, LCP ≤2.5 s, CLS ≤0.1):** CLS passes. Performance and LCP are **not met**
here, and were not met in the baseline either (product 83, LCP 3.6–3.7 s). The dev proxy is plain http on localhost
and adds latency. The real budget check has to run against the storefront or an unpublished theme preview URL on a
quiet machine; that has not been done.

## Not verified
- **Theme editor** add/edit/reorder/remove for every section and block: needs an admin login. Checklist ready in
  docs/audit/editor-test.md, every row open.
- Lighthouse on the real storefront or a theme preview (only the dev proxy was measured).
- `article` template (no blog articles in the store), `password`, `customers/*` (new customer accounts),
  `gift_card` (needs a real gift card): not rendered, same as the baseline.
- Real devices (only Chrome at 1440 and 390 widths).
- Review features with genuine data: only tested with clearly labelled sample data on the dev theme (OQ-10).
- Compliance review of the new comparison row "Particles from knife use" (Yadav et al. 2023) and the admin product
  title "Plastic-Free" (OQ-1, not in docs/CLAIMS_REGISTER.md).
