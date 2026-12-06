# Checks run on 2026-12-06

Branch `feat/REQ-040-reviews` (commits `59175e0` CSS split, `8448f50` reviews). Dev theme 192659816723 at http://127.0.0.1:9292.
Screenshots marked `TESTDATA` were taken with temporary, clearly labelled test reviews that were removed afterwards.
Nothing review-related shows on the store until genuine reviews are entered.

| Check | Result | Evidence |
|---|---|---|
| Theme check (`shopify theme check --fail-level error`) | 86 files, 0 offenses | [theme-check.txt](theme-check.txt) |
| Accessibility (axe) on the product page, 1440 and 390 | 0 violations (`[]` = none) | [axe-product.txt](axe-product.txt) |
| CSS split: pixel diff of 11 templates × 2 widths vs `docs/screenshots/baseline` | 12 identical. The rest differ only where the product title appears: it was renamed in Shopify admin to "SafePrep™ Plastic-Free Cutting Board" (not a theme change) | [css-split-pixel-diff.txt](css-split-pixel-diff.txt), crops in [screenshots/](screenshots/) named `css-split-*-title-change-only` |
| Review slider behaviour (prev disabled at start, Next scrolls one card, external links `noopener noreferrer`, star label) | Pass at 1440 and 390, no page errors | [slider-functional-test.txt](slider-functional-test.txt) |
| Rating above the title, square tiles and plain stars | Renders | `screenshots/rating-above-title-*-TESTDATA.png` |
| Review slider look, desktop and mobile | Renders | `screenshots/review-slider-*-TESTDATA.png` |
| Shipping/returns links under Add to cart, before vs after | Only visible change without review data (+41px) | `screenshots/policy-links-before-after-*.png` |

Not checked: theme editor add/remove/reorder of the new section and blocks (needs admin login); Lighthouse (Phase 3).

## Later the same day: scrolling text band and wood vs Rosaea table (commit `46f7425`)

| Check | Result | Evidence |
|---|---|---|
| Theme check | 87 files, 0 offenses | re-run before commit |
| Scrolling text: moves, pause button stops it, label switches Pause/Play, resumes | Pass at 1440 and 390 | `screenshots/scrolling-text-*.png` |
| Wood vs Rosaea table: column order Wood boards → Rosaea; original table still Rosaea → Plastic → Wood | Pass | `screenshots/compare-wood-vs-rosaea-*.png` |
| JS error with two comparison tables on one page ("CompareTable already declared") | Found and fixed (script wrapped) | page errors now `[]` |
| axe on the product page with all new sections and sample reviews | 0 violations at 1440 and 390 | re-run output `[]` |
| Sample reviews preview | Renders; sample data is NOT committed | `screenshots/*-SAMPLEDATA.png` |
