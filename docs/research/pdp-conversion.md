# Product page conversion research (December 2026)

How leading ecommerce brands and UX research groups get product-page visitors to buy, compared against the
Rosaea SafePrep page as it stands (templates/product.json) and the target in PRD §B9.2.

## How much to trust each source

| Source type | Examples | Reliability |
|---|---|---|
| Independent usability research | Baymard Institute, Spiegel Research Center (Northwestern) | High. Large samples, published methods. Baymard's detailed findings are paywalled; only public summaries used here. |
| Platform case studies | Shopify (Our Place) | Medium. Real brands, but written to sell the platform. |
| CRO agency write-ups | ConvertCart, SplitBase | Low to medium. Self-reported single A/B tests with no published sample sizes. Treat lifts as "this worked once", not as a forecast. |

No brand publishes its own product-page conversion data. Brand examples below show *what* they do, not proof that it works.
Results from unverifiable sites (cloned store domains, unattributed quotes) were left out.

## What the evidence says

### 1. Reviews do most of the persuading, and the first five matter most
- Spiegel Research Center: a product with five reviews was 270% more likely to be bought than one with none.
  Almost all of the lift comes within the first 10 reviews, mostly the first five.
- Reviews lifted conversion more on higher-priced items (+380%) than lower-priced ones (+190%).
- Purchase likelihood peaked at an average rating of 4.0–4.7 and dropped as it approached 5.0. A perfect score reads as fake.
- Reviews from verified buyers raised purchase likelihood 15% over anonymous ones.
- Baymard: 89% of sites don't reply to negative reviews. Test participants said visible replies show the brand "cares".
- Baymard: 63% of sites don't let shoppers browse all customer photos across reviews.

**Rosaea today:** no reviews on the page. PRD §B9.2 puts rating under the title and a reviews section below the fold.
**Blocked by:** OQ-10 (are existing reviews genuine?) and app approval (AGENTS.md: no app installs without written approval).
Never seed or invent reviews; FTC treats testimonials as the brand's own claims.

### 2. Show the full cost and delivery time before checkout
- Baymard (Feb 2024 survey of 1,012 US adults): 48% abandoned a cart because extra costs (shipping, tax, fees) were
  too high. Baymard's 2026 list puts it at 39–40% among shoppers who weren't just browsing; the difference is the base used.
- Same list: 20% abandoned because delivery was too slow, 12% because they couldn't see the total cost up front.
- Baymard: 67% of sites don't show a total-cost or shipping estimate near the Buy button.
- ConvertCart (vendor): adding a delivery estimate to Boxhill's product page lifted conversion 6.8%.

**Rosaea today:** price and payment terms show; no shipping cost or delivery estimate. The PRD has a delivery estimator
above the fold. **Blocked by:** OQ-7 (real delivery ranges per market). Never invent delivery times.

### 3. Put the return policy next to the Buy button
- Baymard: 60% of 1,032 shoppers look for return information on the product page; 15% of 1,026 US shoppers abandoned an
  order in one quarter because the return policy was unsatisfactory. 44% of sites don't link it from the product content.
- Our Place shows a 100-day trial and free shipping on the Always Pan page itself.

**Rosaea today:** the assurance block covers composition, knife wear and nickel, but there's no returns line or link.
**Blocked by:** OQ-9 (return address, who pays return shipping). Any AU guarantee copy must add "in addition to your rights
under the Australian Consumer Law".

### 4. Show the product at real size
- Baymard: 42% of test users tried to judge a product's size from its photos; 37% of sites have no "in scale" image.
  GoPro shows the camera in a hand; a Burke Decor shopper abandoned a lamp because its height was unclear.

**Rosaea today:** two sizes (40 × 32 cm and 49 × 40 cm) and lifestyle shots exist (dough, raw meat), but no image
compares the two sizes against something familiar (a chef's knife, a sink, a standard counter depth).
**Action:** shoot one image per size with a known object, and make it the first image shown for that size. No approval needed.

### 5. Keep the Buy button in reach
- ConvertCart (vendor): a sticky add-to-cart button lifted orders 66% for an art-supplies brand.

**Rosaea today:** already built (sticky-atc section). Nothing to do.

### 6. Answer objections in the page, not just in the FAQ
- SplitBase (vendor): a product comparison feature lifted Hyperice's conversion 6.2%; a fabric info chart lifted another
  brand's 26.8%.
- Practitioner view: high-converting pages weave objection handling into the layout, instead of treating the page as a spec sheet.
- Category signal: third-party reviewers mark down cookware brands that say "non-toxic" without disclosing materials.
  Illuminate Labs says Caraway's product pages should publish what's in the coating, and LeafScore notes the coating recipe
  isn't published, though test reports are. In this category, disclosure builds trust.

**Rosaea today:** this is the page's strongest area. It has a 7-row sourced comparison table, a trade-offs section
(knife wear, when to choose wood, nickel), stated composition and an FAQ. Gaps against PRD §B9.2: the table needs 9 or more
rows, and the "test reports" accordion is hidden until reports exist (OQ-2).

### 7. Make the value obvious above the fold
- Our Place leads with "10 functions, 1 pan". A third-party teardown (Landing Doctor, opinion) still said the
  "replaces 8 pieces" math should be more prominent. Shopify's case study credits a simpler checkout with higher conversion.

**Rosaea today:** the header says "304 stainless steel" and "Non-porous surface is easy to clean", followed by benefit
bullets. The "why steel" reason sits below the fold, in the compare table. **Option:** one compliant line above the fold that
links to the comparison, such as "No plastic in the cutting surface. See how it compares →". Run it through compliant-copy
first; the claim needs OQ-1 (is the whole construction plastic-free?) before it can be stated broadly.

### 8. Smaller items (low priority for a one-product store)
- Video: ConvertCart (vendor) saw a 4% lift from a "how it works" video. The video block exists; it needs real footage.
- Gifting: Baymard found 78% of sites hide gift options until the cart. This could matter for holiday traffic.
- Save or wishlist and price-per-unit: not relevant with one product in two sizes.

## What not to copy (compliance)
Competitor pages often use tactics that break our rules (AGENTS.md, compliant-copy skill, ACCC and FTC guidance):
- Countdown timers, "only 3 left" or "selling fast" unless they're true and backed by live data. Fake scarcity is banned.
- Star ratings or review counts that aren't from genuine, verified buyers.
- Struck-through "reference" or "was" prices unless the product really sold at that price.
- "Non-toxic", "toxin-free", "microplastic-free" or other absolutes. Use the wording approved in CLAIMS_REGISTER.md.
- Health outcomes drawn from the Yadav et al. 2023 estimate.

## Priority list for Rosaea

| # | Change | Expected impact (evidence) | Status |
|---|---|---|---|
| 1 | Genuine reviews: rating near title, review section, replies to negative reviews | Highest (Spiegel) | Blocked: OQ-10 and app approval |
| 2 | Delivery estimate and shipping cost near Buy | High (Baymard abandonment data) | Blocked: OQ-7 |
| 3 | Returns or guarantee line linked from the assurance block | High (Baymard 60% / 15%) | Blocked: OQ-9 and ACL wording |
| 4 | In-scale image per size | Medium (Baymard 42%) | Ready: needs a photo shoot |
| 5 | Lab test reports accordion | Medium (category trust signal) | Blocked: OQ-2 |
| 6 | Above-the-fold "why steel" line linked to the comparison | Medium (practitioner opinion only) | Needs compliant-copy check and OQ-1 |
| 7 | Comparison table to ≥9 rows | Low to medium (vendor tests) | Needs sourced rows from CLAIMS_REGISTER.md |
| 8 | Sticky Buy button | Medium (vendor test) | Done |

After launch, A/B test each change one at a time for 14–21 days, rather than relying on others' lift figures.

## Sources
- Baymard Institute, "Product Page UX 2026: 10 Pitfalls and Best Practices" (updated 18 Mar 2026): https://baymard.com/blog/current-state-ecommerce-product-page-ux
- Baymard Institute, product page research overview: https://www.baymard.com/research/product-page
- Baymard Institute, cart abandonment statistics (2026): https://baymard.com/blog/cart-abandonment-rate
- eMarketer on the Feb 2024 Baymard survey: https://www.emarketer.com/content/extra-costs-are-the-top-reason-consumers-abandon-online-carts
- Spiegel Research Center, "How Online Reviews Influence Sales": https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales
- Spiegel Research Center, "From Reviews to Revenue": https://spiegel.medill.northwestern.edu/from-reviews-to-revenue/
- ConvertCart, DTC A/B test results (vendor): https://www.convertcart.com/blog/increase-dtc-store-conversion-rate
- SplitBase, DTC split tests (vendor): https://splitbase.com/blog/split-tests
- Shopify, Our Place case study (vendor): https://www.shopify.com/case-studies/our-place
- Our Place, Always Pan page: https://fromourplace.com/pages/non-stick-always-pan
- Landing Doctor, Our Place teardown (opinion): https://landingdoctors.com/teardowns/fromourplace-com
- Illuminate Labs, Caraway review: https://illuminatelabs.org/blogs/health/caraway-cookware-review
- LeafScore, Caraway review: https://www.leafscore.com/eco-friendly-kitchen-products/cookware/caraway-cookware-review/
