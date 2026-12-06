# Build progress log

Append newest entry at the **top**. Each REQ completion should cite AC evidence (command output, preview URL, screenshot note).

---

## 2026-12-06 — Refactor Phase 3: final checks (stop for owner review)

**Branch:** `feat/REQ-040-reviews` @ `5f3b865` (includes Phases 1–2 from `refactor/editable-theme`) · **Status:** checks run, report in docs/audit/final.md. Waiting for owner review; theme editor test not run.

### Evidence
- `shopify theme check --fail-level error`: 96 files, 0 offenses.
- Pixel diff against the baseline, 22 screenshots (docs/screenshots/final): 10 identical, 12 different. Every other difference is explained: the admin product title change, the blog's new empty state, and the product page's intended new sections. Nothing unexplained.
- axe at 1440 and 390: 0 violations on index, product, collection, list-collections, cart, search, 404 and blog. The contact page has the same 2 admin-content issues as the baseline.
- Lighthouse mobile (dev proxy): accessibility 100, SEO and best practices unchanged, CLS 0. Performance was lower (home 63–69, product 64–78, against 85 and 83 in the baseline), but the machine ran about 2× slower: the unchanged home page and Shopify's own scripts slowed by the same factor. A same-conditions A/B on the product page with the new sections off vs on gave a median of 71 vs 70. Budgets of ≥85 and LCP ≤2.5 s are not met on the dev proxy, as in the baseline.
- Repo scans: no secrets in history, no sample reviews committed, no placeholder text, every `t:` key and `| t` lookup resolves.

### Not verified
- Theme editor add/remove/reorder (docs/audit/editor-test.md, needs admin login).
- Lighthouse on the real storefront or theme preview; real devices.
- Compliance review: comparison row "Particles from knife use"; admin title "Plastic-Free" (OQ-1).

---

## 2026-12-06 — PDP: scrolling text band + wood vs Rosaea comparison

**REQ:** REQ-020 (PDP) additions requested by owner · **Branch:** `feat/REQ-040-reviews` · **Commit:** `46f7425`

- New `scrolling-text` section (phrase blocks, separator, speed, direction, colour scheme, pause button, reduced-motion fallback). On the PDP under the product section with phrases already on the page.
- `compare-table`: new "Rosaea column position" setting; second instance "Wood or steel?" (wood left, Rosaea right) reusing the sourced rows; one new row "Particles from knife use" (wood: "Measured in the study", Yadav et al. 2023 source), **needs compliance review**.
- Fixed: a second comparison table on a page threw "CompareTable already declared"; the script is now wrapped.
- Evidence: docs/audit/checks/2026-12-06/README.md (theme check 0, axe 0 at 1440/390, behaviour checks).
- Sample reviews were added to the dev theme for an owner preview only (`config/settings_data.json`, `templates/product.json` uncommitted). Remove before any commit or push.

---

## 2026-12-06 — REQ-040 reviews (Trustpilot-style rating + slider) and PDP shipping/returns links

**REQ:** REQ-040 (reviews), with the REQ-035 returns link · **Branch:** `feat/REQ-040-reviews` (from `refactor/editable-theme` @ `59175e0`) · **Status:** built and tested with test data; **not visible on the storefront until genuine review data is entered** (OQ-10).

### Done
- Theme settings > Reviews: source name (default "Trustpilot"), rating out of 5, review count, profile link, star style (square tiles / plain), star colour. When the rating is empty, the theme falls back to the standard `reviews.rating` / `reviews.rating_count` product metafields that review apps write.
- `snippets/review-stars.liquid` (half-star fill, `role="img"` label) and `snippets/review-summary.liquid` (stars, score, "N reviews on Trustpilot"); shared by the PDP block and the slider.
- `blocks/_review-rating.liquid`: rating above the product title (links to profile in a new tab, to #reviews, or nowhere). Hidden without a rating.
- `sections/review-slider.liquid` + `assets/review-slider.js` (deferred web component, scroll-snap, swipe, arrow buttons, disabled at the ends, reduced-motion aware) + `assets/section-review-slider.css`. Review blocks: stars, title, text, name, date, verified, photo, link to original, brand reply. Hidden when no review has text and a name. Added to product.json after Trade-offs (empty).
- `blocks/_policy-links.liquid`: shipping and returns links under Add to cart. Product page links to the existing /pages/shipping-policy and /pages/refund-policy (Shopify admin policies are empty: /policies/* return 404).
- Research behind the choices: docs/research/pdp-conversion.md.

### Evidence
- `shopify theme check --fail-level error`: 86 files, 0 offenses.
- With temporary, clearly labelled test data on the dev theme (removed afterwards; settings_data.json identical to git): rating shows "4.6 · 128 reviews on Trustpilot", aria-label "Rated 4.6 out of 5 stars", external links `target=_blank rel="noopener noreferrer"`; slider prev disabled at start, Next scrolls one card (304px at 1440, 320px at 390); tiles and plain styles both render; no page errors (only the dev-proxy CORS/shop.app messages present before this change).
- axe on the PDP at 1440 and 390: 0 violations (with test data).
- PDP without review data vs pre-change screenshot: only change is the shipping/returns row (+41px).

### Not verified / open
- Theme editor add/remove/reorder of the new section and blocks (needs admin login).
- OQ-10: no genuine reviews or Trustpilot profile yet; nothing renders until they exist. Review text must be copied word for word, never written.
- Store data: the product title was changed in admin to "SafePrep™ Plastic-Free Cutting Board". "Plastic-free" is not in docs/CLAIMS_REGISTER.md and depends on OQ-1; flagged to the owner, not changed.

---

## 2026-12-06 — Refactor Phase 0 + Phase 1 (editability): checkpoint for review

**REQ:** theme refactor (editable theme) · **Branch:** `refactor/editable-theme` (baseline `8318e5f`) · **Status:** Phase 1 ready for review; Phases 2–3 not started.

### Planning sequence (skills.md)
1–3. No new UI, no Figma: structure-only refactor. Visual source stays DESIGN.md + baseline screenshots.
4. Content inventory: docs/audit/inventory.md (every file read).
5. Components: colour schemes, shared theme blocks, block-based PDP buy box, sticky ATC section.
6. States: empty settings hide output (buttons need label + link; jump links hide with no rows).
7. Responsive: verified by 1440/390 pixel diff.
8. A11y: axe 0 violations on home and PDP at 1440 and 390.

### Done
- Phase 0: docs/audit/baseline.md (theme check, Lighthouse, axe), 22 baseline screenshots, docs/audit/inventory.md, architecture contract appended to AGENTS.md.
- Colour schemes (Theme settings > Colors): surface, alt, butter, butter-50, mint, brand, brand-deep, seasonal, ink, mapped to DESIGN.md tokens; they generate the `band--<id>` classes.
- Theme blocks: heading, text, button, image, icon-feature, accordion-item, badge, spacer, video; private `_list-item` and PDP blocks.
- main-product buy box built from reorderable blocks (@theme + @app allowed); sticky add to cart is its own section.
- Every section with a colour: `color_scheme` setting replacing hardcoded bands or ad-hoc selects; section spacing controls; JSON migrated (docs/audit/migrations.md).
- Buttons without a link no longer render with `href="#"`; "open first row" is a setting; cart drawer shipping line setting; header shop name escaped; stats eyebrow bug fixed.
- All schema labels moved to locales/en.default.schema.json (707 strings).

### Evidence
- `shopify theme check --fail-level error`: 81 files, 0 offenses.
- Pixel diff vs baseline (shoot-all.js + diff.js, threshold 48): 22/22 identical (home, product, collection, list-collections, page, cart, cart-filled, search, search-empty, 404, blog at 1440 and 390).
- PDP functional check: sticky bar shows after scrolling past Add to cart, follows variant change, URL gets `?variant=`; jump links list Material facts, Knife care, Nickel, Use & care and open their rows; Copy button present.
- axe (wcag2a/aa/21aa/22aa + best-practice): 0 violations on home and PDP at 1440 and 390.

### Not tested / open
- Theme editor add/remove/reorder: needs an admin session (docs/audit/editor-test.md is a Phase 3 item).
- `rosaea.*` metafields: blocks accept dynamic sources, but no metafield definitions exist; creating them is a store write that needs approval.
- whats-included keeps up to 4 rows per tab as settings: tabs render each block twice (tab + panel), which theme blocks cannot do.
- feature-band and stats-aura keep their own palette selects (token-based colour fields / WebGL palettes, not flat bands).
- Lifestyle photos remain theme assets used as fallbacks (uploading to Files is a store write).

---

## 2026-12-06 — Comparison rebuilt (reference style, mobile), homepage filled out

**REQ:** homepage + PDP comparison · **Branch:** working tree on `feat/REQ-024-homepage-polish` (not committed) · **Status:** in progress (competitor data needed).

### Planning sequence (skills.md)
1–3. Directories: comparison pattern only; no Figma file.
4. Reference (owner screenshot, structure only): heading left; table right with text column names, the brand column on a tinted panel, chevron rows, ticks / crosses / dashes, footnote. Reference copy and colours not used.
5. Rosaea source: PRD (comparison before trade-offs; every cell cites its own source; homepage order hero › proof › problem › featured › comparison teaser › standard › … › FAQ). CLAIMS_REGISTER wording only. Competitor cells filled only where sourced: plastic and wood are not steel (Yadav et al. 2023 tested PE/PP and wood boards), the plastic "tens of millions a year" estimate (Yadav), wood easier on knife edges (approved knife-wear wording). Rosaea gets an honest cross on knife edges. Everything else is a dash. **NEEDS REVIEW:** the PE/PP and wood board materials cited to Yadav 2023 are not register rows yet.
6. Direction: text-led, green Rosaea panel, ink icons for the other columns, chevrons in brand green.
7. Composition: `sections/compare-table.liquid` rewritten (row sub-label + explanation, detail row listing each cell's source, link setting, 3 or 4 columns); `snippets/compare-cell.liquid` (no superscripts; dash bar); new `assets/compare-table.js` (aria-expanded toggles). Homepage: comparison after the featured product, FAQ band (4 PDP questions) before the footer; value grid becomes a swipe row on mobile.
8. Review: real table semantics kept on mobile (no display changes); 44% label column at 390 so words don't break; keyboard toggles; axe.

### Verification
- `shopify theme check --fail-level error`: 61 files, 0 offenses.
- axe-core: home 1440 `[]`, 390 `[]`; PDP 1440 `[]`, 390 `[]`.
- flow.js: drawer, sticky ATC, menu OK; `pageErrors: []`.
- Comparison: table 768px wide at 1440, 358px at 390 (no scroll, no page overflow); rows 1 and 4 open/close with sources listed per column.
- First 390 pass broke "microparticles" mid-word (40% label column, `overflow-wrap: anywhere`); fixed (44%, `break-word`).
- Screenshots: `docs/screenshots/step-12/` (comparison closed/open on both pages, full homepage at 1440/390).

---

## 2026-12-06 — Comparison table (PDP), light footer, statement reveal homepage-only

**REQ:** PDP comparison + global chrome · **Branch:** working tree on `feat/REQ-024-homepage-polish` (not committed) · **Status:** in progress (competitor data needed).

### Planning sequence (skills.md)
1–3. Directories: comparison and footer patterns only; no Figma file.
4. Reference (owner screenshot, structure only): big stat + statement on the left, check/cross table with a highlighted "us" column on the right. Product images in the column heads replaced by text ("Us" / "Them" tag + name), per the owner. Reference copy not used.
5. Rosaea source: PRD v1.1 (comparison before trade-offs; every cell cites its own source; plain-language hardness) and CLAIMS_REGISTER (no competitor disparagement without per-cell sources; "no plastic in cutting surface" blocked, OQ-1). Filled cells: 304 (18/8) composition, non-porous / easy to clean, nickel disclosed, knife wear (a cross for Rosaea), trade-offs listed, all sourced to PDP anchors; plastic cells only where Yadav et al. 2023 supports them (material studied; "tens of millions per year" estimate). Every other competitor cell shows a dash, "Not assessed". **NEEDS REVIEW:** "Polyethylene or polypropylene" for the plastic column is cited to Yadav 2023 but is not a register row yet.
6. Direction: text-led; green "us" column (brand cap, soft green body, 2px outline); muted crosses and dashes; 304 stat in brand green.
7. Composition: new `sections/compare-table.liquid` (rows + numbered Source blocks, optional third column, band, anchor) and `snippets/compare-cell.liquid` (forces a dash when the cited source is missing). Locale strings `sections.compare.*`. New token `--font-stat-size` (2× display-xl). Footer rewritten to a light, generic-theme layout (wordmark + line + newsletter left, link columns right, disclosure lines, © / policies / socials bar); dark and photo options kept; big name off by default. `templates/product.json`: statement reveal removed, comparison added before trade-offs.
8. Review: real `<table>` with caption, `th` scope, hidden Yes/No/Not assessed text; 24px citation targets; scroll region only for the 3-column variant; 390/1440; axe.

### Verification
- `shopify theme check --fail-level error`: 61 files, 0 offenses.
- axe-core: PDP 1440 `[]`, 390 `[]`; home 1440 `[]`, 390 `[]`.
- flow.js: cart drawer, quantity, Esc close, sticky ATC, menu, announcement all OK; `pageErrors: []`.
- PDP order: main › trust › why › stats › bento › features › included › checklist › **compare** › trade-offs › FAQ; statement reveal count PDP 0, home 1. All citation links resolve to a source item.
- First 390px pass overflowed by 4px (table min-width inside a 1fr grid); fixed with `minmax(0, 1fr)` and tighter mobile cells. Re-run: no horizontal overflow at 390/1440.
- Footer: light soft-green default; image option checked by injecting a photo in the browser (not saved).
- Screenshots: `docs/screenshots/step-11/`.

### Open
- Sourced competitor values (plastic, and wood/titanium if wanted) are needed from the owner for a ≥9-row table (PRD).

---

## 2026-12-06 — Footer rebuilt: green band, wordmark, statement boxes, colour or image background

**REQ:** global chrome · **Branch:** working tree on `feat/REQ-024-homepage-polish` (not committed) · **Status:** in progress.

### Planning sequence (skills.md)
1–3. Directories: footer pattern review only; no Figma file.
4. Reference (owner screenshot, structure only): sign-up top left, big wordmark + social icons, link columns with coloured heads, bordered statement boxes, policy bar, oversized cropped name. Seasonal snowflakes/lights not used.
5. Rosaea source: statements use approved CLAIMS_REGISTER wording (nickel disclosure, knife wear). The supplement-style FDA disclaimer from the reference does not apply to a cutting board and was not used. Social links stay hidden until real accounts exist (OQ-8). No offer/SMS wording (no approved offer); email sign-up kept with its consent checkbox.
6. Direction: forest green 60, yellow heads/wordmark 30, gold submit 10.
7. Composition: `sections/footer.liquid` rewritten; block types `menu`, `links` (6 hand-picked links), `statement`; settings for background type, colour, image, tint, wordmark image, big name, socials. Social line icons added to `snippets/icon.liquid`.
8. Review: contrast, tap targets (32px link rows, 48px social tiles), image tint legibility, 390/1440, axe.

### Verification
- `shopify theme check --fail-level error`: 59 files, 0 offenses.
- Sync race: `footer-group.json` uploaded before the new section schema ("Type must be defined in schema"); re-saved after the section synced.
- axe-core initially flagged the decorative big name (color-contrast). Moved it to a CSS pseudo-element (aria-hidden); re-run: home 1440 `[]`, 390 `[]`; PDP 1440 `[]`, 390 `[]`.
- Footer renders Learn / Shop / Help columns, 2 statements, 0 social tiles (none set); no horizontal overflow at 390/1440.
- Image background checked by injecting a product photo in the browser (not saved): photo visible under a 70% forest tint, text legible.
- Screenshots: `docs/screenshots/step-10/`.

---

## 2026-12-06 — Statement reveal (text blur reveal) on homepage and PDP

**REQ:** homepage + PDP polish · **Branch:** working tree on `feat/REQ-024-homepage-polish` (not committed) · **Status:** in progress.

### Planning sequence (skills.md)
1–3. Directories: reveal/motion pattern only; no Figma file.
4. Caraway: large serif statement bands as rhythm breaks (structure only).
5. Rosaea source: copy reuses approved wording (feature band intro; CLAIMS_REGISTER knife-wear line). New `reveal` motion tokens added to DESIGN.md + css-variables.
6. Direction: one statement per page. Home: forest-green band between featured product and value grid. PDP: page background between the checklist and the trade-offs.
7. Composition: pasted React TextBlurReveal ported to `sections/text-reveal.liquid` + `assets/text-reveal.js` (vanilla web component, CSS keyframes, deferred, loaded only with the section). No React, framer-motion, Tailwind or shadcn.
8. Review: semantics (h2 + visually hidden sentence, aria-hidden segments; no aria-label on a heading), reduced motion, no-JS fallback (text visible), 390/1440, axe.

### Verification
- `shopify theme check --fail-level error`: 59 files, 0 offenses.
- Playwright: before scroll `is-armed`, first segment opacity 0 (11 segments home, 17 PDP); after scroll `is-revealed`, last segment opacity 1; no page errors at 1440 and 390.
- Reduced motion: not armed, 0 segments, sentence shown as written.
- axe-core: PDP 1440 `[]`, 390 `[]`; home 1440 `[]`, 390 `[]`.
- Fixed: link arrow lost its space inside the inline-flex link (added a gap).
- Screenshots: `docs/screenshots/step-9/` (mid-animation and settled, both pages; reduced motion).

---

## 2026-12-06 — Green/yellow 60-30-10 palette; Caraway-style bento, What's included and FAQ

**REQ:** PDP polish (REQ-020 scope) + site palette · **Branch:** working tree on `feat/REQ-024-homepage-polish` (not committed) · **Status:** in progress.

### Planning sequence (skills.md)
1. **AgenticSkills / 2. UiChemy:** design-taste redesign pattern: palette first, then the three owner-flagged sections.
3. **Figma Community:** no Figma file; critique-then-polish workflow idea only.
4. **Caraway (structure only):** "Designed With Intention" bento (yellow band, cream cards, caption in the card), FAQ (centred 2:3 columns, +/− rows), What's included (photo tabs, accordion left, big photo right). No Caraway copy: FAQ title is "Questions, answered.".
5. **Rosaea source:** owner set the palette rule: green dominant, yellow secondary, 60-30-10. ATC stays coral per PRD v1.1. Wine (`seasonal`) kept as a campaign-only token.
6. **Direction:** 60% green = sage-tinted surfaces + green bands; 30% yellow = butter bands, cream cards, sand buttons; 10% = gold `accent` on green + coral ATC.
7. **Composition:** Liquid/CSS only; one new token pair (`accent`, `on-accent`).
8. **Review:** contrast computed for every new pair (DESIGN.md Colors), axe, overflow, flows.

### Changed
- `snippets/css-variables.liquid`: new values for surface, surface-alt, butter, butter-50, mint, sand, brand, brand-deep, hairline; new `accent` #D4AF37 / `on-accent`.
- Offer card: `brand-deep` panel, gold COPY button. Feature band: new "forest" palette (default) with gold icons. Stats: "meadow" palette replaces wine. Homepage trust bar: wine → butter.
- Feature bento: cream cards, `title-md` 400 captions, 16:9 small tiles.
- What's included: 96px photo tabs restored (equal width, up to a third each, one line on mobile), Caraway-style accordion (no top rule, primary rules, 24px +/−), 5:4 photo, centred.
- FAQ: +/− icons, top rule back, centred ~1080px block with 2:3 columns, heading "Questions, answered.".
- `DESIGN.md`: palette with 60-30-10 roles and contrast ratios; bento, What's included, FAQ, offer card, feature band, trust bar, PDP blueprint.

### Verification
- `shopify theme check --fail-level error`: 58 files, 0 offenses.
- axe-core: PDP 1440 `[]`, 390 `[]`; home 1440 `[]`, 390 `[]`. No horizontal overflow on either page at 390/1440.
- Cart flow: `pageErrors: []`, sticky ATC and mobile menu OK.
- Screenshots: `docs/screenshots/step-8/` (full PDP and home at 1440/390; bento, included, FAQ, offer card).

---

## 2026-12-06 — PDP: trust bar shape, FAQ, code card, stats section, section rhythm

**REQ:** PDP polish (REQ-020 scope) · **Branch:** working tree on `feat/REQ-024-homepage-polish` (shared with the homepage pass below; not committed yet) · **Status:** in progress.

### Planning sequence (skills.md)
1. **AgenticSkills:** design-taste review workflow; fix the four owner-flagged areas first, then rhythm.
2. **UiChemy:** existing-project redesign pattern; keep Liquid/CSS tokens, change layout and states only.
3. **Figma Community:** no Figma file for this task; applied the critique-then-polish workflow idea only.
4. **References:** Caraway trust bar (3 columns, icon above text on mobile); Spacegoods FAQ structure (title left, chevron rows, "View all" arrow box); BF10 card (joined code + bold Copy). Structure only, no copy or assets.
5. **Rosaea source:** tokens from `css-variables.liquid`; stats figures from CLAIMS_REGISTER row "304 stainless composition" + nickel disclosure. A rust-resistance line was dropped (not in the register). No bold weight token exists, so the Copy button uses weight 500 + uppercase tracking.
6. **Direction:** PDP order now main → trust → why → **stats** → bento → overlay → included → checklist → trade-offs → FAQ.
7. **Composition:** pasted React FluidAuraStats ported to `sections/stats-aura.liquid` + `assets/stats-aura.js` (vanilla web component, deferred, loaded only when the section renders). No React, Tailwind or framer-motion.
8. **Review:** checked semantics, tap targets, reduced motion, empty states, 390/1440 layouts, console and axe (below).

### Changed
- **Trust bar (mobile):** 3 equal columns, 48px icon centred above `body-sm` text; desktop unchanged. This also applies on the homepage (shared section), replacing the one-column mobile rows from the draft entry below.
- **What's included:** tab thumbnails removed (markup, `thumb`/`thumb_position` settings, CSS); tabs are text only.
- **Offer card:** dashed code box joined to a `sale` uppercase COPY button with icon on one row at every width; hover darken, press nudge.
- **FAQ band:** flat list, title left (sticky on desktop), chevron-down rows with 24px padding, no top rule; optional "View all FAQs" link + arrow box (blank in template: `/pages/faq` returns 404); background select. FAQPage JSON-LD kept.
- **Stats section (new):** up to 4 cards; WebGL colour field from palette tokens on hover/tap, context created lazily on first activation, renders only while active/fading; reduced motion = still frame; no WebGL = token gradient.
- **Section rhythm:** adjacent sections on the same background drop the second one's top padding (why → stats, included → checklist → trade-offs now 48/72px apart instead of double).
- `DESIGN.md`: trust bar mobile, offer-code + stat-card tokens, FAQ, Stats, section rhythm, PDP blueprint 5a, documented Don't exceptions (stats cards, overlay panel, stats colour field). `sale` usage now includes the Copy button.

- **Feature band (new, replaces the feature overlay on the PDP):** `sections/feature-band.liquid`. Wine colour field from tokens, bordered list of 5 feature rows (icon left, uppercase title + line right) and 2 badge tiles, per the owner's reference. Copy from CLAIMS_REGISTER (304 composition, non-porous/easy to clean, knife wear vs wood, nickel disclosure) plus product sizes. `feature-overlay.liquid` stays available in the editor but is no longer on the template.

### Verification
- Feature band: theme check 58 files, 0 offenses; axe PDP 1440 `[]`, 390 `[]`; no horizontal overflow at 390; screenshots `feature-band-1440.png`, `feature-band-390.png`.
- `shopify theme check --fail-level error`: 57 files, 0 offenses.
- axe-core: PDP 1440 `[]`, 390 `[]`; home 1440 `[]`, 390 `[]`.
- Flow: add to cart, drawer, qty → $108.00 USD, Esc closes, sticky ATC, mobile menu, announcement; `pageErrors: []`.
- Copy button: label "Copied", status "Code ROSAEA10 copied", clipboard `ROSAEA10`.
- Stats: hover (1440) and tap (390) give `is-active is-gl`. Console errors were Shopify dev-proxy CORS/CSP only (cdn origin trials, shop.app frame).
- Screenshots: `docs/screenshots/step-7/` (trust, offer, faq, included, stats idle/active at 390 and 1440).
- Open: ROSAEA10 is preview-only and must be replaced before publish.

---

## 2026-12-05 — Homepage visual polish pass (draft)

**REQ:** REQ-024 (homepage) · **Branch:** `feat/REQ-024-homepage-polish` · **Status:** in progress; no REQ marked complete.

### Planning sequence (skills.md)
1. **AgenticSkills:** selected the design-taste/review workflow; audit the existing page and fix its highest-impact visual issues first.
2. **UiChemy:** selected the existing-project redesign pattern; retain the Shopify stack and prioritize type, color, layout and spacing.
3. **Figma Community:** the AI-skills listing could not be inspected; used Figma’s official guide for the relevant reusable-workflow guidance.
4. **Caraway:** used the editorial split and contrasting benefit-band rhythm as references only; no copy, claims or imagery copied.
5. **Rosaea source:** kept the Newsreader/Inter pairing and existing palette; resolved the Add to Cart token conflict in favor of PRD v1.1 / TASKS (`#BE513A` with off-white text).
6. **Frontend direction:** homepage remains material-facts-first, with one editorial hero, a distinct wine benefits band, an image/text transparency split, the featured product and the story grid.
7. **Composition:** used existing Liquid/CSS components; no React, Tailwind or new UI dependencies.
8. **Review focus:** heading balance, readable copy measures, contrasting section bands, compact mobile trust items, responsive footer and horizontal overflow.

### Updated
- `snippets/css-variables.liquid` and `DESIGN.md`: Add to Cart now uses the approved coral `#BE513A` with off-white text (4.65:1 contrast), instead of the conflicting amber token. `sections/styleguide.liquid` reflects the same palette.
- `assets/base.css`: editorial hero copy and split-panel copy are constrained to 60ch and 62ch for steadier line lengths.
- `sections/trust-bar.liquid`: editor label describes the seasonal value as “Wine”. `templates/index.json` already selects the wine band for the homepage.
- The current type system remains Newsreader for headings and Inter for interface/body copy; mobile and desktop scales remain in the CSS tokens.

### Preview / verification
- Shopify dev preview started on the documented dev store with `shopify theme dev --store mav6yr-rp --port 9394`; local preview URL: `http://127.0.0.1:9394` (dev theme ID `192659816723`). No live theme was modified.
- Rendered preview returned HTTP 200 at **1440px** and **375px**. Both widths use Newsreader headings (58px desktop / 36px mobile), the benefits band renders wine (`rgb(92, 36, 51)`) with off-white text, and Add to Cart renders coral (`rgb(190, 81, 58)`). Trust band height: 80px desktop / 112px mobile; mobile list is one column. Document scroll width did not exceed the viewport’s content width.
- Console/page errors and warnings: **0** at both widths. Full-page screenshots: `docs/screenshots/step-6/home-1440.png`, `docs/screenshots/step-6/home-375.png`; hero/benefit-band viewport captures: `home-1440-top.png`, `home-375-top.png` in the same folder.
- The development product currently renders **Sold out** from the store’s inventory state; inventory was not changed. No theme check or commit was run; no commit is being made in this pass. Existing homepage/PDP copy and claims were not changed.
- Phase 0 remains in progress in `TASKS.md`; REQ-024 remains a draft and is not marked done.

---

## 2026-12-05 — Product page: code card after the points, reassurance box

**REQ:** REQ-020 (PDP) · **Branch:** `rebuild/from-scratch`

- Offer card moved directly under the benefit points. **Preview-only code `ROSAEA10`** ("Welcome offer · Extra 10% off with code") set at the owner's request. It is not a live Shopify discount and must be replaced with a real code (or blanked) before this theme is published.
- New reassurance box under Add to cart / instalments: sage-tint card, 48px icon (list or upload), rich text with a bold lead. Content uses approved copy only ("Know before you buy: …"); guarantee and delivery-date wording wait on approval (OQ-7, guarantee pending).
- Buy box order verified: head → points → offer card → hairline → sizes / ATC / instalments → reassurance box → jump links → accordions.
- Verified: theme check 0 offenses; axe 0 violations at 1440 + 390; Copy puts ROSAEA10 on the clipboard and shows "Copied", 0 page errors. Screenshots: `docs/screenshots/step-5/buy-box-full-1440.png`, `buy-box-full-390.png`.
- Gotcha: Shopify rejects schema `header` content over 50 characters, and `theme check` does not flag it. The upload failed, the preview returned 500, and the template's new settings were dropped until it was re-sent.

---

## 2026-12-05 — Product page: benefit points, copy-code offer card, checklist + overlay sections

**REQ:** REQ-020 (PDP) · **Branch:** `rebuild/from-scratch` · dev server `http://127.0.0.1:9292`

### Changed
- **Benefit points:** up to 4 check-circle points under the title plus a "Material facts →" link (all theme-editor settings, hidden when empty).
- **Offer card** replaces the old green promo card: ink panel, sand eyebrow, title, and an optional discount code with a Copy button (`copy-code` component; clipboard API with a selection fallback, "Copied" state, screen-reader status). Code left blank: the only live code, WELCOME10, covers the "Home page" and "Shop All" collections, and SafePrep is in neither, so it would fail at checkout.
- **New section `checklist-split`:** heading, eyebrow sub-heading, copy, 2-column check list, link, photo on either side; band option.
- **New section `feature-overlay`:** full-bleed photo with a translucent blurred panel (left/right), eyebrow, headline, up to 3 bordered feature rows (serif stat or icon + uppercase text), optional button. Mobile: photo on top, panel overlapping it.
- **Bento:** Caraway-style surface cards (photo edge to edge, `body-md` caption, left-aligned header), optional left/right label chips for a comparison photo; desktop tiles shortened.
- **Why card:** widened to `container-wide`, `body-md` copy, arrow on the button.
- DESIGN.md: new `offer-card`, `offer-code`, `overlay-panel` tokens; components and PDP blueprint updated.

### Verified
- `shopify theme check --fail-level error` → 56 files, 0 offenses.
- axe-core: 0 violations, PDP 1440 + 390.
- Copy button (demo code injected in the test page only): clipboard holds the code, label → "Copied", status announced.
- PDP flow (size → $54.00, ATC drawer, qty → $108.00 USD, Esc, sticky ATC, mobile menu), jump links and tabs pass with 0 page errors. Test cart cleared.
- Screenshots: `docs/screenshots/step-5/`.

### Notes
- Dev sync raced on three quick edits to `main-product.liquid`, so the preview served the old schema and dropped the new settings; fixed by forcing a re-upload.
- Shop Pay's GTStandard font never finishes loading in headless Chrome; screenshot scripts block it (test-only).

---

## 2026-12-04 — Product page: Caraway-style buy box, jump links, What's included tabs

**REQ:** REQ-020 (PDP) · **Branch:** `rebuild/from-scratch` · dev server `http://127.0.0.1:9292` (store `mav6yr-rp`)

### Changed
- **Buy box:** sand tag chip, title with the price aligned right on the same row (desktop), hairline, "Select Size" as two equal-width tiles, centred instalments line.
- **Jump links (PRD v1.1 anchor nav):** "Jump to" pills built from the accordion anchors (Material facts, Knife care, Nickel, Use & care). A link opens its accordion and scrolls to it.
- **New section `whats-included`:** thumbnail tabs (arrow keys / Home / End), accordion left, specs line + "Material facts →" link, photo right. One tab (SafePrep board) for now: Care kit waits on OQ-4, Packaging on OQ-1. Placed between the bento and Honest trade-offs per the DESIGN.md blueprint.
- **Overview icons:** the feature icon list now includes knife, info, returns, calendar and gift (the template already used "knife").
- **Tokens synced from the uncommitted DESIGN.md edits:** muted `surface-butter` (#F5F2EA), `surface-butter-50` (#FAF8F3), `surface-mint` (#E7EBE7), smaller display/headline scale, eyebrow 12/16 at 0.12em. Trust bar now uses 32px icons and compact left-aligned rows on mobile; homepage trust bar is wine.
- **Not applied:** DESIGN.md now lists `body-md` as 12px/24px. Kept 16px pending confirmation; 12px would shrink every paragraph site-wide.

### Verified
- `shopify theme check --fail-level error` → 53 files, 0 offenses.
- axe-core: 0 violations, PDP + home, 1440 + 390 (fixed one target-size issue on the What's included link).
- Playwright: jump link opens #nickel and scrolls it into view (1440 + 390); tab selected and panel visible; size tiles in 2 columns; full PDP flow (49 × 40 cm → $54.00, ATC drawer, qty → $108.00 USD, Esc, sticky ATC hidden at top / shown on scroll, mobile menu) with 0 page errors. Test cart cleared.
- Screenshots: `docs/screenshots/step-4/product-1440.png`, `product-390.png`, `home-1440.png`, `home-390.png`.

### Blocked / hidden (missing data)
- Comparison table (plastic / wood / titanium / Rosaea): the PRD needs ≥9 rows with a source per cell; only 3 approved claims exist.
- "Don't forget these" add-ons: the only other product is a pillow, not a pairing. Care kit is OQ-4.
- Lab-results line and reviews: OQ-2 / OQ-10.

---

## 2026-12-04 — Homepage polish: everyday hero, distinct icon bar, Caraway-style product card, story grid

**REQ:** REQ-024 (homepage), REQ-020 (shared buy box) · **Branch:** `rebuild/from-scratch` · dev server `http://127.0.0.1:9292` (store `mav6yr-rp`)

### Changed
- **Hero:** year-round by default. Panel setting now Everyday / Sage / Ink / Seasonal (wine only for campaigns). Buttons end in "→". Optional small link under the buttons (offer terms), hidden when empty.
- **Trust bar:** new Ink band (homepage) so it no longer blends into the green hero or the stone band below. 40px icons, `body-md` text, more height. Each item takes an uploaded custom icon, falling back to the built-in icon list.
- **Featured product:** sand tag chip, larger title, price on the same row (right), hairline, "Select Size: 40 × 32 cm" pills, ATC, centred instalments and "View full details".
- **Story grid:** text up to `body-md`; spacing fixed.
- **Spacing bug fixed site-wide:** component lists, the hairline and the variant fieldset reset `margin`, which cancelled `stack-*` spacing (trust bar was 48px tall, divider and intro touched content). Removed those resets; `hr` margin now reset at element level.
- **Mobile hero buttons** wrap to a second row instead of splitting the label.
- DESIGN.md updated: `seasonal` colour, hero panel options, trust bar, featured product, story grid.

### Verified
- `shopify theme check --fail-level error` → 0 offenses.
- axe-core: 0 violations, home + PDP, 1440 + 390.
- Playwright: homepage card size switch → label "49 × 40 cm", $54.00, ATC adds that size; PDP flow (variant, ATC drawer, qty → $108.00, Esc, sticky ATC, mobile menu) passes with 0 page errors. Test carts cleared.
- Screenshots: `docs/screenshots/step-3/home-1440.png`, `home-390.png`, `product-1440.png`, `product-390.png`.

### Not changed / open
- Hero copy is the evergreen pass ("A different kind of cutting board."). "Prep without the plastic." is one setting away and still depends on OQ-1.
- Featured-product badge left blank (setting exists). Estimated ship date stays hidden until OQ-7.

---

## 2026-12-04 — Evergreen first-draft storefront pass

**Scope:** REQ-012 shared announcement copy, REQ-020 product-page draft, REQ-023 cart messaging, REQ-024 homepage. **No REQ marked complete.**

### Updated
- Added root `skills.md` as the project design/build skill pack and added it to the UI planning read-first sequence in `AGENTS.md`.
- Made the homepage evergreen and material-led, replaced unverified shipping/guarantee messages with product facts, and varied the fourth story tile with SafePrep product media.
- Reworked shared announcements and product-page trust/FAQ messaging to remove free-shipping and 100-day-guarantee claims that remain pending in `CLAIMS_REGISTER.md`.
- Removed the cart drawer’s unverified shipping promise. Shipping can be added back when the market terms are confirmed.

### Checked
- Read the provided design-skill directories, Figma’s official skill guide, Caraway’s current storefront, Rosaea’s design/claims docs, and the relevant local Shopify skills.
- Manually reviewed the changed template content and confirmed the homepage and product-page draft no longer use the unverified shipping/guarantee copy.

### Not verified
- Shopify Theme Check, local Shopify preview, responsive browser views, and browser console. Port 9292 is not running in this workspace, so existing screenshots are not evidence for this revision.
- This is a local first draft only; no theme was pushed or published.

---

## 2026-12-04 — Homepage layout pass toward the Caraway reference

**REQ:** REQ-024 · **Branch:** `rebuild/from-scratch` · preview `http://127.0.0.1:9292`
**Status:** Visual pass on the sections already built. Claims unchanged.

### What changed
- Hero photo now covers the whole right column (the white gap under the board is gone). The red “304 stainless” sticker is off the homepage. Copy column is capped at 65 characters.
- Trust bar is a slimmer strip: 24px icons, no translucent seam on the dark bands. Homepage stays brand green under the wine hero.
- Featured product title and price are larger, and the chosen size sits next to “Select size”.
- Story grid sits on the stone band so it separates from the product block above it.

### Verified
- `shopify theme check --fail-level error` → 52 files, 0 offenses.
- Preview at 1440: hero fills, icon bar is its own strip, product buy box and four story cards read as separate sections.
- Preview at 390: no horizontal overflow (`scrollWidth` 390). Photo, then the wine panel.

---

## 2026-12-04 — Homepage: seasonal hero, separated icon bar, size label, story grid

**REQ:** REQ-024 (homepage, still in progress) · **Branch:** `rebuild/from-scratch`
**Status:** Local sections updated. Preview not opened: `shopify theme dev` exited before a URL (CLI asked to log in, then the token request failed with `socket hang up`).

### Built
- **Hero** (`sections/hero-split.liquid`): Panel setting **Seasonal** (wine `#5C2433`) or **Everyday** (brand green). Homepage is Seasonal, with editable eyebrow and heading. No invented discount.
- **Trust bar**: Own band with a hairline and three even columns. Icons are truck, returns, and layers, each selectable. Homepage band stays brand green so it does not blend into the wine hero. Paper and Seasonal bands are also in the editor.
- **Featured product + PDP buy box**: Option rows read “Select {name}” and show the chosen value (sizes, when the product has them). Optional image badge and a note under the options; both stay blank unless filled in.
- **Story grid** (`sections/value-grid.liquid`): Centered heading, intro, 4:5 images, optional link. Homepage copy stays on the claims register.

### Verified
- `shopify theme check --fail-level error` → 52 files, 0 offenses.

### Not met
- No preview URL, no 375/1440 pass, no console check. Blocked on Shopify CLI login.

---

## 2026-12-04 — Rebuild steps 2–4: global chrome, homepage, product page

**Branch:** `rebuild/from-scratch` · **Store:** `mav6yr-rp.myshopify.com` (Rosaea) · development theme #192659816723 only.
**Status:** Built in one run, as the user asked. Waiting for review.

### Built
- **Global:** `announcement-bar` (2 messages, 5s rotation, arrows, pauses on hover/focus), `header` (3 sticky rows: announcement 28 / main 44 / category 34; mega menu for links with children; mobile hamburger `<dialog>` drawer with search), `footer` (newsletter + consent, menu columns, policies, social hidden when empty), `cart-drawer` (`<dialog>`, 420px, Section Rendering API, qty stepper, remove, payment icons). Header and footer live in section groups.
- **Homepage (`templates/index.json`)**, following the DESIGN.md blueprint order: hero split → trust bar (brand-deep) → transparency split → featured product (mini-PDP) → value grid.
- **Product page (`templates/product.json`)**: breadcrumb + gallery (arrows + thumbnail strip) + buy box (tag, title, price, size pills, ATC, Shop Pay instalments, promo card, accordions with anchors, nickel microcopy) → sticky ATC → trust bar (butter) → "Why we made this" card → feature bento → image + accordion "Honest trade-offs" → FAQ band (+ FAQPage JSON-LD).
- JS: `assets/global.js` (announcement, menus, cart drawer) and `assets/product.js` (variant picker, AJAX add, gallery, sticky ATC). Both deferred and vanilla.
- Images: lifestyle photos copied from `docs/photos/` to `assets/rosaea-*.jpg` (8 unique; 5 were duplicates). Product slots use the store's own SafePrep media through `image_url`/`image_tag`.

### Sections not rendered (no real data, per DESIGN.md / AGENTS.md)
- Category tiles (fewer than 3 real destinations), product rail (2 online products, needs 4), UGC rail (no creator videos), full-bleed video band (no footage), what's-included tabs (Care Kit unknown, OQ-4), comparison table (PRD v1.1 requires a source per cell; titanium and the Rosaea "no plastic" row are unsourced or blocked), reviews (none), pairs-well rail (<2 other products).

### Verified
- `shopify theme check --fail-level error` → 0 offenses.
- Interaction test (Playwright, 1440px, `?country=US`): size switch updates price to $54.00 and `?variant=`; ATC opens the drawer with the right line; + qty → $108.00 USD; Esc closes and returns focus; sticky ATC appears after scroll; mobile menu opens; announcement arrows rotate; 0 page errors. Test cart cleared afterwards.
- axe-core 4.10 (wcag2a/aa, 2.1aa, 2.2aa, best-practice): 0 violations on home and PDP at 1440 and 390 (fixed: scrollable gallery not focusable, mobile trust bar scroll).
- Screenshots: `docs/screenshots/step-2/home-1440.png`, `home-390.png`, `product-1440.png`, `product-390.png`.
- Caraway references captured to `docs/reference/caraway-home-*.png` and `caraway-pdp-*.png` (cutting-board-set PDP).

### Caraway comparison pass (diffs found → fixed)
- Featured product and value grid sat in a 720px column; Caraway's content column is about 1160px. Moved both to `container-wide`. DESIGN.md's 720px looks like a measurement taken from a half-scale screenshot. **The DESIGN.md token needs a decision.**
- Footer: Caraway puts the newsletter on its own row above 4 link columns, with stacked bottom rows. Matched.
- Mobile trust bar: Caraway uses 3 columns with the icon above the text. Matched (was a horizontal scroll). Container lists lost their gutter to the list reset; fixed.
- Mobile hero CTAs: side by side as on Caraway. Header search pill widened.
- Bento: main 4:5 tile left a gap under the two 1:1 tiles; columns now 8fr/5fr.
- **Kept per DESIGN.md (differs from Caraway):** mobile hero puts the photo first (Caraway puts the text panel first). Pills are 48px pills (Caraway PDP option buttons are squarer). PDP title is headline-sm 28px (Caraway's is about 36px). Promo card is brand-deep (Caraway's is red).

### Not met / open
- **Lighthouse mobile (preview URL):** Home 63, PDP 55; accessibility 97, SEO 92/100. The preview adds a 1.65s `preview_theme_id` redirect and Shopify's preview-bar JS (speed index 26–38s). This does not meet the ≥85 target as measured. A clean measurement needs the theme served without the preview bar.
- **Storefront availability is market-based.** Visitors outside AU/US see "Sold out" (the product isn't sold to their country). Tested with `?country=US`.
- **Product admin data has banned claims:** description says "Zero microplastics, zero bacteria, zero odor. COD available across Pakistan." Images 2–3 carry text overlays (one shows "HOMESOLVE"). The theme hides images 2,3 and never renders the description or Product JSON-LD. Fix in admin.
- Hero H1 "Prep without the plastic." was set at the user's request. It still depends on OQ-1 (no plastic in the cutting surface, feet unverified).
- 100-day guarantee wording is pending legal review in CLAIMS_REGISTER. "Free tracked shipping to AU & US" comes from PRD §B8.
- Lifestyle photos are 1000–1400px wide (DESIGN.md asks for ≥1600 for full-bleed slots).
- Contact/policy pages use legacy template suffixes (`page.contact` etc.) that fall back to `page.json`. Step 5.

---

## 2026-12-04 — Rebuild step 1: tokens, fonts, styleguide

**Branch:** `rebuild/from-scratch` (Horizon left untouched on `main`)
**Store:** `mav6yr-rp.myshopify.com`. Storefront `<title>` reads **Rosaea**. The user named it as the dev store on 2026-12-04. `theme dev` uses development theme #192659816723 only; the live theme was not touched.
**Status:** Step 1 done locally. Waiting for review.

### What changed
- Snapshot commit of the pre-rebuild working tree (Horizon edits, DESIGN.md, untracked sections). The `rosaesa-*.jpg` photos moved to `docs/photos/`.
- Removed Horizon `sections/`, `blocks/`, `snippets/`, `assets/`, templates, locales and config. Rewrote the minimum OS 2.0 skeleton from scratch: `layout/theme.liquid`, `layout/password.liquid`, `config/settings_schema.json` (theme_info + logo/favicon), `config/settings_data.json`, `locales/en.default.json`, and every required template. They render through `main-resource`, `main-customer` and `main-password`, which steps 3–5 will replace.
- `snippets/css-variables.liquid` covers every DESIGN.md token: `--color-*`, `--font-*` (mobile scale by default, desktop at ≥750px), `--space-*`, `--radius-*`, `--motion-*`, `--shadow-overlay`, plus component sizes (button 48, input 44, search 32, badge 104, header rows 28/44/34, trust bar 56/48, drawer 420).
- Self-hosted fonts from Fontsource (OFL): `assets/newsreader-400.woff2` (22 KB, preloaded) and `assets/inter-var.woff2` (48 KB, weights 400/500). Two font files on first view.
- `assets/base.css`: type classes, containers, bands, buttons (primary/secondary/ATC), pill-save, badge-circle, tag-eyebrow, input-pill, input with round submit, search-pill, checkbox, variant pills, accordion, checklist, image-slot skeletons, overlay surface, focus ring, reduced motion.
- `sections/styleguide.liquid` + `templates/page.styleguide.json` (noindex).

### Verified
- `shopify theme check --fail-level error` → 32 files, 0 offenses.
- Preview at `http://127.0.0.1:9292/pages/contact?view=styleguide` (no `styleguide` page exists in admin yet). 1440px: display-xl 68px. 390px: 40px. No horizontal overflow. Newsreader 400 and Inter 100–900 loaded.
- axe-core 4.10 (wcag2a/aa, 2.1aa, 2.2aa, best-practice): 0 violations at 1440 and 390.
- Console: no theme errors. Remaining entries come from Shopify's injected scripts on the local proxy (origin_trials CORS, shop.app frame-ancestors) and a `/favicon.ico` 404 (no favicon set).
- Screenshots: `docs/screenshots/step-1/styleguide-1440.png`, `docs/screenshots/step-1/styleguide-390.png`.

### Fixed during the visual check
- The body-md sample contained a `;` that split it into a stray row. Changed the list delimiter.
- Variant pills had no top spacing under the search pill (fieldset margin reset beat the stack margin).
- Removed the "Disabled" button demo. DESIGN.md has no disabled token.

### Values reused because DESIGN.md has no exact token (review)
- Focus ring: `--border-active` 2px ink, offset `--link-underline-offset` 3px (on-brand colour on dark panels).
- Checkbox size: `--space-md` 16px. Newsletter round submit: `--input-height` 44px circle.
- Hover darken uses `color-mix(… #000 6%)`.

### Open
- `docs/reference/` (Caraway 1440/390 screenshots) does not exist. It's needed for the per-section loop from step 2.
- Amber conflict: DESIGN.md `action` #EDB23A (used) vs PRD v1.1 #BE513A. DESIGN.md also allows an amber "NEW" tag in the category bar, which conflicts with "amber only on Add to Cart".
- Lighthouse not run (the styleguide isn't a scored page; Home/PDP come in steps 3–4).

---

## 2026-11-25 — Store note, theme install reverted

**Status:** Development theme uploaded to mav6yr-rp was deleted. Local preview is back on the previous dev shop.

- mav6yr-rp.myshopify.com is the Rosaea shop. Connector only. Do not theme-push or theme-dev there unless asked.
- Removed development theme **Development (2127b0-LAPTOP-JUPLDQN7)** (#192327024915) from that shop.
- Left in place: live **main theme** (#190535106835) and unpublished **Refresh** (#190569546003).
- Local `SHOPIFY_FLAG_STORE` is `d0np9p-i0.myshopify.com` again so theme dev stays on the previous development theme.

---

## 2026-11-24 — Photo homepage in the Caraway scroll

**Status:** Local preview updated. Not committed.

### What changed
- Homepage is now one photo layout (`sections/rosaesa-landing.liquid`) in Caraway’s order: dark hero, offer row, category photos, setup cards, lifestyle splits, mosaic, full-bleed image, comparison, email.
- Kitchen photos live in `assets/rosaesa-*.jpg` (hero eager, the rest lazy).
- Footer copyright reads Rosaesa. Homepage does not render the Pharma Pak catalog.
- `shopify theme check --fail-level error` → 0 errors (27 existing warnings).

### Verified
- http://127.0.0.1:9292 at 1440px and 375px: hero, offer row, category strip, and setup cards render with photos. No gummy/supplement copy in the page tree.

### Not tested
- Lighthouse. Real Rosaesa SKUs (cards are editorial until products exist). Store admin name is still Pharma Pak.

---

## 2026-11-24 — Schema fix + Caraway-inspired homepage

**Status:** Upload errors fixed; development theme push succeeded

### Fixed (Shopify schema upload)
- Removed blank `"default": ""` from Rosaea section/block schemas (Shopify rejects empty defaults)
- Removed invalid `url` setting defaults
- Capped `button_border_radius_*` at **100** (999 rejected)
- Replaced `{{ settings.color_palette.* }}` template interpolations with hex (push rejected “not a resource setting”)
- Renamed `sections/steps.liquid` → `sections/rosaea-steps.liquid` so PDP template resolves
- Full push to development theme **#167510835440** — success, 0 upload errors

### Caraway-inspired redesign
- Homepage hero: “Quit plastic boards.” + proof-first subcopy
- Trust strip (shipping / guarantee) under hero
- Stat + citation campaign band (Yadav 2023, qualified)
- Comparison table with Rosaea column highlight
- New **Transparency is our standard** dark band (Caraway pattern, ACCC-safe wording)
- Checklist, trade-offs, lead magnet, FAQ retained

### Preview
- Local: http://127.0.0.1:9292
- Remote: https://d0np9p-i0.myshopify.com?preview_theme_id=167510835440

### Note
- Shop is still branded **Pharma Pak** in admin (store name). Theme content is Rosaea. Rename store / menus separately.

---

## 2026-11-24 — Initial theme draft (REQ-001 + foundation draft)

**REQ:** REQ-001 (complete locally), REQ-010 / 012 / 020 / 023 / 024 (draft)
**Status:** Local draft ready; store preview blocked on correct shop

### Done

- Standalone git repo in `Rosaesa/`; Horizon **4.5.0** at root; tag `horizon-v4.5.0`; `upstream` → `Shopify/horizon`
- Part D agent files: `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/` (PRD + final-pack), skills in `.cursor/skills/` + `.claude/skills/`, `.gitignore`, `.env.example`, `.shopifyignore`, `.theme-check.yml`, GitHub Actions theme-check
- Docs: `PRD.md` (v1.1), `TASKS.md`, `CLAIMS_REGISTER.md`, `APPS.md`, `DESIGN-REFERENCE.md`, `METAOBJECTS.md`
- Ant Design shallow-cloned to `reference/ant-design` (gitignored); patterns mapped in `rosaea-ui-elements` skill
- Design tokens: `snippets/rosaea-tokens.liquid` injected in `layout/theme.liquid`; Horizon `color_palette` + Fraunces/Inter; **action `#BE513A`** (4.74:1 on white; PRD `#C8553D` was 4.35:1)
- 15 Rosaea sections + 8 theme blocks + 3 JS assets (bundle picker, delivery estimator, PDP anchor nav)
- Templates: `templates/index.json` (§B9.1 order, launch-without-lab CTAs), `templates/product.safeprep.json` (§B9.2 below-fold + Horizon sticky ATC)
- Header announcements: free shipping + 100-day guarantee; cart drawer free-shipping bar snippet
- `shopify theme check --fail-level error` → **0 errors** (7 Horizon-base warnings only)
- Theme Check: disabled `UnknownFilter` noise for Horizon `applicable_disclosures` via inline disable comments

### NOT TESTED / blocked

- `shopify theme push --unpublished` / Lighthouse / 375–1440 keyboard pass — CLI is authenticated to a **Pharma Pak** shop (live theme "Pharma Pak v2"), not Rosaea. Did **not** push to avoid polluting that store.
- Need: `SHOPIFY_FLAG_STORE=<rosaea-store>.myshopify.com` then `shopify theme push --unpublished` + `shopify theme share`
- REQ-002 baseline metrics, REQ-003 admin export audit, REQ-004 OQ-1/OQ-2 product verification

### Assumptions

- Connected Shopify CLI session belongs to a different brand; Rosaea store URL still TBD
- Sample comparison rows / FAQ copy are compliant draft content pending claims register owner sign-off
- Care Kit / 2-board bundle SKUs pending OQ-4 (picker UI only)

### Next

1. Point CLI at Rosaea store (or create free development store)
2. Push unpublished theme + share preview
3. Run Lighthouse mobile Home/PDP; keyboard pass drawer/accordion/sticky ATC
4. Answer OQ-1 / OQ-2 before enabling lab chips

---

## 2026-11-24 — REQ-001 agent setup (earlier)

**REQ:** REQ-001 — Repo + tooling  
**Status:** Completed locally (theme dev against Rosaea store still pending)

**Done this session**

- Horizon theme baseline tagged **4.5.0** in repo
- `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, `.claude/skills/`, `.cursor/skills/` installed per PRD Part D
- Agent documentation scaffold created under `docs/`
