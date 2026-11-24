# Rosaea Redesign PRD v1.0: Anti-Microplastics Kitchen Store (Shopify OS 2.0)

**Bottom line:** Rebuild Rosaea on Shopify's free Horizon theme as a proof-first, single-hero-product brand. The conversion bet is evidence: a published lab report, honest trade-offs on knife wear and nickel, and transparent delivery times. It is not louder health claims. One blocking prerequisite comes before any build work: confirm that the SafePrep™ board is 304 steel on both faces, with no polypropylene or "wheat-straw" side or plastic feet, and get a third-party composition and food-contact report for the actual batch. If a plastic side exists, the anti-microplastics positioning fails and the product must be changed first.

## TL;DR
- **What to build:** a Horizon-based OS 2.0 theme with 9 core templates. The PDP is built around proof: lab report, a 304 material facts panel, a knife-care section, and a comparison against plastic, wood and titanium. All copy follows ACCC/FTC rules: claim only what the evidence shows, with qualifications shown next to the claim.
- **How agents build it:** in 7 phases, with numbered requirements (REQ-xxx), testable acceptance criteria and a Definition of Done. Ready-made `CLAUDE.md`/`AGENTS.md`/`.cursor/rules`/`SKILL.md` files keep context small and make work happen on unpublished themes only.
- **Biggest risks (honest assessment):** the store is a dropshipper with 7–14 business-day delivery, has no lab documentation yet, and makes a stainless claim in a category where titanium brands sell against "steel leaches nickel." Trust has to come from documents, not design.

---

# PART A — Preface: Research Summary

## A1. What makes a good PRD (applied here)
Problem first, then one measurable goal. Explicit non-goals under their own heading. Functional and non-functional requirements kept separate.\[1\] Every must-have gets testable acceptance criteria (Given/When/Then or a checklist a tester could fail).\[2\]\[3\] Acceptance criteria are per requirement; the Definition of Done is cross-cutting.\[1\] Tables over prose.\[3\] The document stays living and versioned.\[1\]

## A2. Writing specs for AI coding agents
- **Spec-driven development.** GitHub's Spec Kit formalises four phases: Specify → Plan → Tasks → Implement. Each task should be small enough to implement and test in isolation.\[4\]\[5\] Here, Part B is the spec and plan, §B14 is the task source, and Part D holds the operating rules.
- **Use "MUST", not "should."** Practitioners report that agents treat "should" as optional and fill gaps with assumptions.\[6\] This PRD uses MUST/MUST NOT and lists open questions explicitly so the agent stops and asks.
- **Context files.** `AGENTS.md` is the cross-tool open format (Cursor, Codex, Copilot).\[7\] Claude Code reads `CLAUDE.md`, so ours imports `AGENTS.md`. Cursor project rules are `.cursor/rules/*.mdc` files with `description`/`globs`/`alwaysApply` frontmatter; a plain `.md` file there is ignored.\[8\]\[9\]
- **Skills.** Project skills live at `.claude/skills/<name>/SKILL.md`. Frontmatter `name` is lowercase-hyphenated, max 64 chars; `description` is what Claude matches against. Only the frontmatter loads at startup, so specialist knowledge stays out of context until needed.\[10\]\[11\]\[12\]
- **Keep context small.** The agent reads this PRD once, then works phase by phase from `docs/TASKS.md`, logging to `docs/PROGRESS.md`.

## A3. Reference-site findings → what Rosaea copies

| Site | What they do well | Components to copy | Rosaea mapping |
|---|---|---|---|
| **Caraway** (Quit Microplastics) | Multi-channel campaign launched March 2025 (ads, influencers, email, organic). Ad copy cites studies on plastic shedding into food, and for the first time Caraway partners with doctors, nutritionists, health coaches and scientists in its ads (Modern Retail); visuals put plastic containers side by side with wood and metal options. Caraway told Modern Retail that orders for featured items were up 107% YoY and prep-ware revenue up 125%, with cutting boards and utensils becoming a top-five driver of acquisition and repeat purchases (brand-reported). Sitewide announcement bar, #QuitMicroplastics PDP badge, "How We Compare" tables, FAQs, bundles like "26-Piece Set to Quit Microplastics" with savings.\[13\]\[14\] | Campaign page; side-by-side visual; PDP badge; comparison table; savings bundle | `/pages/quit-plastic-boards`; PDP comparison; "Board + Care Kit" bundle |
| **Taima Titanium** | Proof-first headline ("SGS lab tested, FDA-compliant, 99.89% pure"), specs list, knife FAQ.\[15\] **Weakness:** an independent directory notes the SGS claim "publishes no certificate or report number"; copy uses absolutes ("100% toxin-free").\[16\]\[17\] | Proof badges above the fold; specs table | Copy the structure, **not** the absolutes. Publish the full report PDF with lab, number and date. |
| **Life Without Plastic** | Certified B Corp since 2006; 1% for the Planet; founders' book (2017). Tips pages admit "life completely without plastic" isn't realistic for most people.\[18\]\[19\]\[20\] | Founder story; pragmatic tips; curation | About narrative; non-alarmist Microplastics 101 |
| **Grove "Unplastic Shop"** | With the Oceanic Preservation Society (*The Plastic Detox*, Netflix): 500 curated products, shop by room, checkmark standards ("Plastic never touches anything you ingest") plus a standards PDF.\[21\]\[22\] **Plastic Playbook** lead magnet (room-by-room checklist, with Million Marker). "4 high-impact ways" tips, each with a product rail.\[22\]\[23\] | Standards checklist + PDF; tip→product rail; lead magnet | "The Rosaea Standard"; "Plastic-Free Kitchen Checklist" via Klaviyo |
| **Gimme the Good Stuff** | Researching since 2010; "more than half a million families" visit yearly. Good/Bad/Sneaky framework, guides with embedded products, phone and hours in the header.\[24\] Its cutting-board guide prefers solid wood and rubber, not metal; informed buyers will have read it.\[25\] | Guide-with-products; per-material verdicts; visible support | "Cutting board materials compared" with an honest verdict table |
| **Steel/titanium DTC peers** (Titan's Kitchen, Siraat, Houseland) | Prominent 100-day guarantees.\[26\]\[27\] Houseland's blog concedes steel dulls edges faster than wood and publishes hardness data.\[28\] | Guarantee badge near ATC; trade-off article | Knife-care section; "Is steel right for you?" block |

**Merged direction:** Grove's clarity of standards, Caraway's campaign energy and comparisons, Taima's proof structure without the absolutes, Gimme's guide-led education, Houseland's candour.

## A4. Fact base for objection handling (use exactly; do not inflate)
- **Plastic boards shed particles.** Yadav et al., *Environmental Science & Technology* 2023 (57(22):8225–8235) estimated 14.5–71.9 million polyethylene microplastics per year from PE boards and 79.4 million from polypropylene boards, or 7.4–50.7 g/year (PE) and 49.5 g/year (PP).\[29\]\[30\] It was a small-scale lab study with modelled exposure, so present it as an *estimate*. It also measured wood microparticles; don't imply wood is "zero."\[31\]
- **Knife wear.** Kitchen knife steel is roughly 56–61 HRC. Annealed 304 sheet is far softer: MakeItFrom lists annealed 304 at Brinell 170 and Rockwell B 79 (roughly 70–90 HRB across sources). Steel boards still dull edges faster than wood because the surface doesn't give, so edges roll or chip. **Position this as a trade-off, never as "knife-safe."**
- **Nickel/chromium.** Kamerud, Hobbie and Anderson (Oregon State University; *J Agric Food Chem* 2013, 61(39):9495–501) found stainless cookware leaches Ni and Cr into *acidic foods cooked for hours*. After 6 h of cooking, Ni and Cr in tomato sauce rose up to 26- and 7-fold respectively, with new steel leaching the most; after the 10th cycle the figures were 88 µg Ni and 86 µg Cr per 126 g serving. A board involves brief, mostly non-acidic, unheated contact, but no published data supports "zero leaching." Disclose that 304 contains ~8–10.5% nickel and ~18–20% chromium,\[32\] and advise nickel-allergic customers to consult their doctor.
- **Compliance.** The ACCC's 12 December 2023 guide, "Making environmental claims: A guide for business", sets eight principles for environmental claims: accurate; evidence-backed; don't hide information; explain qualifications; avoid broad unqualified claims; clear language; visuals must not mislead; be open about your transition. The FTC's Health Products Compliance Guidance (Dec 2022) says health claims generally need "randomized, controlled human clinical testing" and treats testimonials as the advertiser's own claims.\[33\]\[34\]

---

# PART B — The PRD

## B1. Executive summary
Rosaea becomes a focused "plastic-free food prep" brand for AU and US kitchens, led by the SafePrep™ 304 Stainless Steel Cutting Board (~$44, compare-at $54). The redesign fixes broken trust basics ("HomeSolve" leftovers, "[7-14]" and "[support email]" placeholders, Shopify's own social links, empty sections, duplicate links, a thin PDP). It then adds a proof layer (lab report, material facts, honest comparisons) and an education layer (Microplastics 101) that turns researchers into buyers.

## B2. Problem statement
Visitors concerned about microplastics find no evidence, no product detail, contradictory branding and unfinished copy, all of which reads as "scam dropshipper." Long, unexplained delivery times and vague returns add risk at the moment of purchase. *(Baseline metrics are captured in REQ-002; no current numbers are assumed.)*

## B3. Goals & non-goals
**Goals (60 days post-launch vs the REQ-002 baseline)**
1. Sitewide CVR +40% relative (floor 2.0%).
2. PDP add-to-cart rate ≥8%.
3. AOV +15% via bundles and cart upsells.
4. Zero brand inconsistencies or placeholder strings (automated check).
5. Mobile Core Web Vitals "good" at p75: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1.\[35\]
6. Email capture ≥3% of sessions.

**Non-goals (v1):** no headless/Hydrogen, custom app or subscriptions; no markets beyond AU/US; no new sourcing beyond ≤4 accessory/bundle SKUs (OQ-4); no health-outcome claims of any kind ("detox," "protects your hormones"); no blog migration beyond redirects.

## B4. Personas
| Persona | Market | Trigger | Objections | What wins them |
|---|---|---|---|---|
| **"Swap-Mode Sarah"** (30–45, parent) | AU & US | Microplastics news/reel | "Gimmick? Will it ruin my knives?" | Study summary, trade-offs, guarantee |
| **"Hygiene Hank"** (meat prep, BBQ) | US | Grooved, smelly plastic board | Size, weight, noise | Specs, dishwasher-safe, raw-meat use |
| **"Researcher Rin"** | AU & US | Comparing steel vs titanium | Nickel; "titanium is better" | Material facts, lab report, comparison |
| **"Gift Grace"** | AU & US | Holiday gift | Delivery time | Delivery estimator, gift note |

## B5. Positioning & messaging pillars
**Positioning:** "The prep surface with no plastic to shed. Documented, not just claimed."
1. **No plastic in the cutting surface.** Solid 304 stainless steel *(only if verified; OQ-1)*.
2. **Proof you can read.** Batch lab report with lab name, report number and date.
3. **Honest trade-offs.** Harder on fine Japanese edges; here's how to use it and when to choose wood.
4. **Built to last, easy to clean.** Non-porous, dishwasher-safe (verify), no oiling.
5. **Risk-free.** 100-day money-back guarantee, free tracked shipping, real humans at a real email.

**Tone of voice:** calm, specific, science-literate, never fear-mongering. Short sentences. Cite sources inline. Use "may," "estimated," "in one study" where science is uncertain. No ALL-CAPS urgency or fake timers.

## B6. Compliant claim language (ACCC + FTC)
| ✅ CAN say (if evidence on file) | ❌ CANNOT say |
|---|---|
| "No plastic in the cutting surface" | "Microplastic-free" (absolute, unless the whole product incl. feet/packaging is documented plastic-free) |
| "A 2023 study estimated plastic boards can shed tens of millions of microparticles a year [link]" | "Plastic boards give you cancer / disrupt hormones" |
| "304 (18/8) stainless; composition verified by [Lab], report #[x], [date]" | "Medical-grade," "FDA-approved," "100% toxin-free," "zero leaching" |
| "Food-contact tested to [standard, e.g., LFGB] — see report" | "Antibacterial" / "kills germs" |
| "Non-porous surface is easy to clean" | "Healthier," "safer for your family" (unqualified) |
| "Will wear knife edges faster than wood; see care tips" | "Knife-safe," "won't dull knives" |
| "Contains nickel; consult your doctor if you have a nickel allergy" | "Hypoallergenic" |
| "100-day money-back guarantee, in addition to your rights under Australian Consumer Law" | Wording implying statutory rights are excluded |

Rules: every factual claim maps to `docs/CLAIMS_REGISTER.md` (claim → evidence → owner → review date). Testimonials can't make claims Rosaea can't make (FTC).\[33\] Reviews are never edited, gated or suppressed. Visuals must not imply certifications Rosaea doesn't hold (ACCC Principle 7).\[36\] Don't use "™" until trademark status is confirmed (OQ-6).

## B7. Brand & design system
**Feel:** clean lab-meets-kitchen. Warm neutrals, brushed-steel accents, one confident action colour, editorial type.

| Token | Value | Use |
|---|---|---|
| `--color-ink` | #1F2A2E | Text |
| `--color-paper` | #FAF8F4 | Background |
| `--color-stone` | #E9E4DB | Bands, cards |
| `--color-steel` | #8C979C | Borders, icons |
| `--color-sage` | #4F6B58 | Brand, trust badges |
| `--color-action` | #C8553D | Primary buttons, ATC (verify ≥4.5:1 with white) |
| `--color-alert` | #B3261E | Errors |
| `--color-success` | #2E7D4F | Stock/in-cart |

- **Type:** headings *Fraunces* or *Newsreader*; body/UI *Inter* (variable). Shopify font library or self-hosted WOFF2, `font-display: swap`, max 2 families / 4 weights. Scale (rem) 0.875/1/1.125/1.375/1.75/2.25/3; body 16px, line-height 1.5.
- **Spacing:** 4px base (4, 8, 12, 16, 24, 32, 48, 64, 96). Section padding 48 mobile / 96 desktop. Max width 1200px. Radius 8px cards, 999px pills; subtle shadows.
- **Components:** buttons, badge, proof chip ("Lab report ↓"), accordion, comparison table, spec table, review card, UGC tile, icon-feature row, sticky ATC, cart drawer, free-shipping bar, delivery estimator, email capture, announcement bar, breadcrumb, toast.
- **Imagery:** real kitchens in natural light; hands at work; raw meat, herbs, dough. Close-ups of the brushed texture and **visible knife marks** (honesty builds trust). "Scored plastic vs steel" side-by-sides. No stock "lab coat" photos; supplier images only after retouching; UGC prioritised.
- **Icons:** 1.5px line icons (Lucide/Phosphor style) inlined as SVG: shield-check, flask, truck, refresh-ccw, droplet, knife, leaf-off, mail.

## B8. Information architecture
```
Home
├── Shop (/collections/all)
│   ├── Cutting Boards (/collections/cutting-boards)
│   ├── Bundles (/collections/bundles)
│   └── Plastic-Free Prep (/collections/plastic-free-prep)  [OQ-4]
├── Product: SafePrep Board (/products/safeprep-stainless-steel-cutting-board)
├── Learn (/blogs/learn) ← Microplastics 101 hub (/pages/microplastics-101)
├── Our Standard & Lab Reports (/pages/our-standard)
├── About (/pages/about)
├── Help: FAQ (/pages/faq) · Shipping (/pages/shipping) · Returns & Guarantee (/pages/guarantee) · Track (/pages/track) · Contact (/pages/contact)
├── Campaign: Quit Plastic Boards (/pages/quit-plastic-boards)
└── Legal: Privacy, Terms, Refund, Shipping policies, Cookie preferences
```
- **Header:** Logo | Shop ▾ | Microplastics 101 | Our Standard | Reviews | search | account | cart. Mobile hamburger adds Track Order and Contact.
- **Announcement bar (max 2):** "Free tracked shipping to AU & US" · "100-day money-back guarantee."
- **Footer:** Shop · Learn · Help · Company columns; email signup; real social links (hidden if none); payment icons; market selector; ABN (if AU-registered) and registered entity/address.

## B9. Page specs (section order is binding)

### B9.1 Homepage
1. **Hero:** H1 "Prep without the plastic." Sub: "Solid 304 stainless steel. Lab-documented. 100-day guarantee." CTAs "Shop SafePrep" / "See the lab report." Real lifestyle image (LCP, preloaded, no slider).
2. **Proof strip:** Lab report published · Free tracked shipping · 100-day guarantee · ★ rating (only once ≥10 real reviews).
3. **The problem, briefly:** scored plastic board image + Yadav 2023 estimate with citation; link to Microplastics 101.
4. **Featured product card:** price, compare-at, sizes, ATC, delivery estimate.
5. **Comparison teaser:** plastic / wood / titanium / SafePrep; links to the PDP table.
6. **"The Rosaea Standard"** checklist (Grove pattern) + PDF.
7. **Reviews/UGC** (app block); hidden if <3 reviews.
8. **Honest trade-offs:** "Who it's for / who should choose wood."
9. **Education rail:** 3 guide cards.
10. **Lead magnet:** "Plastic-Free Kitchen Checklist (PDF)."
11. **FAQ (top 5)** with FAQPage schema (visible FAQs only).
12. **Footer.**

### B9.2 Product page (SafePrep PDP)
**Above the fold (mobile order):**
1. Gallery: 6–10 images + 15–30 s video, including a scale shot, knife-mark close-up, both faces, underside/feet, packaging.
2. Title, ★ summary, price + compare-at with "Save $10" badge (market currency automatic).
3. 3 benefit bullets (§B6 wording).
4. Size selector with sold-out states.
5. Bundle radio cards: Board / Board + Care Kit (save X%) / 2 Boards (save Y%).
6. ATC + dynamic checkout (Shop Pay/Apple/Google Pay).
7. Delivery estimator: "Order today → est. delivery {date_min}–{date_max} to {country}" from market metafields.
8. Guarantee + free-shipping chips; "Lab report ↓" chip.

**Below the fold:**
9. **Material facts** (metaobject `material_facts`): 304 (18/8), Cr 18–20%, Ni 8–10.5%, thickness, dimensions, weight, finish, feet material, dishwasher-safe, origin.
10. **Test reports** (metaobject `test_report`): lab, report number, date, scope/standard, sample, PDF, plain-English "what this does and doesn't show."
11. **Knife-friendliness:** hardness table (knife 56–61 HRC vs annealed 304 ~70–90 HRB); why a softer metal still rolls edges; care tips (push-cut, hone weekly, keep premium Japanese knives on wood); "great for raw meat, dough, fish, garlic" table.
12. **Nickel & sensitivities:** plain disclosure + Kamerud 2013 context (hours of acidic cooking ≠ brief board contact) + "consult your doctor"; link to the titanium vs steel guide.
13. **Comparison table** (metaobject `comparison_row`): microplastic shedding, knife wear, porosity/odour, maintenance, dishwasher, weight, noise, price, nickel × plastic, wood, titanium, SafePrep. Steel honestly loses some rows.
14. **Use & care** icon steps.
15. **Reviews** (photo filter) + UGC grid.
16. **PDP FAQ** (8–12 `faq_item`s filtered by product).
17. **Guarantee block:** 3 steps + AU ACL statement.
18. **Complementary products** (Search & Discovery).
19. **Sticky ATC bar:** appears once the main ATC leaves the viewport; variant, price, ATC.

### B9.3 Collection pages
Hero with 2-sentence intro and education callout ("Why steel? Read the 3-min guide"). Filters only above 8 products. Cards: hover image swap, rating, price/compare-at, "Plastic-free surface" badge only where true, quick-add. Education tile at grid position 4. Bottom: collection FAQ + 150–300 words SEO copy. Empty state links to all products.

### B9.4 Microplastics 101 (education hub)
Structure: what microplastics are → where kitchens contribute (boards, containers, heated plastic, non-stick) → what the science says *and doesn't* (uncertainty box) → 10 practical swaps (progress, not perfection) → product rail per tip → lead magnet → sources list.
SEO clusters (1,200–2,000 words each, author box, sources, last-reviewed date, CTA): "are plastic cutting boards safe," "stainless steel vs titanium cutting board," "do steel cutting boards dull knives," "nickel in stainless steel cutting boards," "non-toxic cutting board," "microplastics in kitchen," "best cutting board for raw meat."

### B9.5 Our Standard & Lab Reports
What Rosaea will and won't sell (no plastic food-contact surfaces; documented composition; no unverifiable health claims); table of all reports; standard PDF; "How we test"; "Request a report" link.

### B9.6 About / mission
Founder story (real name/photo if allowed; OQ-5); why Rosaea exists; honest fulfilment note ("We work with vetted manufacturing partners and ship from [location]" — ACCC Principle 3: don't hide material information); values; contact.

### B9.7 FAQ
Grouped accordions from `faq_item` metaobjects: Product & materials · Knives & care · Health & safety · Shipping · Returns & guarantee · Orders & payment. In-page search. Zero "HomeSolve."

### B9.8 Shipping, Returns & Guarantee
Per-market table (processing 1–3 business days; transit X–Y business days; carrier; tracking) from market metafields, no brackets. Guarantee in 3 steps: email → return instructions → refund within N days of receipt. State who pays return shipping, condition rules and exclusions. AU statutory-rights statement. Page text and Shopify policies share one source (metaobject `policy_snippet`).

### B9.9 Contact
Real domain email (e.g., support@rosaea.com); response promise ("within 1 business day, Mon–Fri AEST"); form with honeypot, order-number field, success/error states; legally required business details.

### B9.10 Track order
Tracking app page with order# + email lookup, a visual timeline and a Contact fallback.

### B9.11 Cart / cart drawer
- Drawer by default (cart page fallback). Updates via Cart AJAX API / Section Rendering API, no reload.
- Free-shipping bar: if all shipping is free, show "Free tracked shipping unlocked ✓"; if there's a threshold, compute per market currency.
- Line items with qty stepper and remove; one Care Kit upsell with one-tap add; gift note.
- Guarantee line, delivery estimate, dynamic checkout buttons; empty state with best-seller.

### B9.12 Checkout, 404, legal
- **Checkout (non-Plus):** checkout editor only; brand tokens; Shop Pay, Apple Pay, Google Pay, cards (PayPal optional). AU prices GST-inclusive. Order-status page shows tracking, next steps and support email.
- **404:** friendly copy, search, links to the product and Microplastics 101; logs a GA4 event.
- **Legal:** Privacy (AU Privacy Act + US state laws), Terms, Refund, Shipping and Contact policies, generated in Settings → Policies and human-reviewed; cookie preferences link in footer; no placeholder text.

## B10. Trust & conversion requirements
- **Reviews:** Judge.me (lighter, cheaper; Okendo if budget allows). Import only genuine reviews with provenance; no supplier/AliExpress imports without legal review and labelling. Review request at delivery +7 days.
- **UGC:** photo reviews; Instagram feed only if the account exists.
- **Badges:** only true ones. No fake "certified" seals.
- **Real support email and social links;** hide icons whose metafield is empty.
- **Delivery transparency** on PDP, cart and shipping page from one metafield source.

## B11. Technical specification
**Platform & theme:** Shopify Online Store 2.0, **base theme Horizon** (free, Shopify-maintained). Horizon launched 21 May 2025 and is built on theme blocks that nest up to 8 levels; Dawn now gets bug fixes only.\[37\]\[38\]\[39\] A one-hero-product store needs flexible PDP storytelling blocks, editor-friendly content and long-term updates without premium-theme JS bloat. Alternative: a premium theme only if built-in bundles/quizzes are wanted, accepting a heavier payload.

**Structure**
- `sections/`: `proof-strip`, `material-facts`, `test-reports`, `comparison-table`, `knife-care`, `trade-offs`, `delivery-estimator`, `lead-magnet`, `standard-checklist`, `sticky-atc`.
- `blocks/`: proof-chip, faq-item, icon-feature.
- `templates/*.json`: `product.safeprep`, `page.microplastics-101`, `page.standard`, `page.faq`, `page.guarantee`, `page.track`, `page.campaign`.

**Metafields/metaobjects (namespace `rosaea`)**
| Definition | Type | Fields |
|---|---|---|
| `material_facts` | metaobject (product ref) | grade, cr_pct, ni_pct, thickness_mm, dims, weight_g, feet_material, dishwasher_safe, origin |
| `test_report` | metaobject list | lab_name, report_no, date, scope, standard, sample, file (PDF), plain_summary |
| `comparison_row` | metaobject list | attribute, plastic, wood, titanium, rosaea, source_url |
| `faq_item` | metaobject list | question, answer, category, products |
| `policy_snippet` | metaobject | key, body |
| `market_delivery` | shop metafield JSON | processing_min/max, transit_min/max, carrier per market |
| `social_links` | shop metafields (url) | instagram, tiktok, facebook, pinterest, youtube |

**Tooling & workflow**
- Node.js ≥22.12, Git ≥2.28, Shopify CLI (`npm install -g @shopify/cli@latest`).\[40\]
- `shopify theme dev` creates a development theme. Per shopify.dev, these don't count toward the theme limit, are deleted after seven days of inactivity, and are also deleted when you run `shopify auth logout`. `shopify theme push --unpublished` creates staging; `shopify theme check` lints; `shopify theme share` gives a preview link. `--allow-live` is **forbidden** for the agent.
- **GitHub integration:** Shopify's sync is two-way: admin edits auto-commit to the connected branch ("can't be disabled") and the code-editor version overwrites GitHub on conflict.\[41\] Connect `main` to the live theme only at launch; agent work stays on feature branches pushed to development/unpublished themes.
- Lighthouse / PageSpeed Insights, axe DevTools, Theme Check, Prettier (Liquid plugin), GitHub Actions.

**Apps (max 7 at launch; each needs approval)**
| Need | Recommended | Notes |
|---|---|---|
| Reviews | Judge.me | App block; schema on |
| Email/SMS | Klaviyo | Welcome + lead magnet, browse/cart abandon, post-purchase education, winback |
| Markets | **Shopify Markets (native)** | AU (AUD), US (USD); no converter app |
| Tracking | Parcel Panel or AfterShip | Tracking page + notifications |
| Fulfilment | Existing dropship app (DSers/AutoDS/supplier) | Don't switch mid-redesign |
| Upsell/bundles | Search & Discovery + Shopify Bundles | No third-party upsell apps |
| Consent | Shopify Customer Privacy banner (or Consentmo/Pandectes) | Must gate pixels |
| Channels | Google & YouTube, Facebook & Instagram (CAPI), TikTok | Customer Events; no pixels in theme.liquid |

**Markets:** AU and US with local currency and rounding; manual AUD prices (ending .95); duties/taxes configured; `/en-au` and `/en-us` subfolders with automatic hreflang.

**Performance budgets (mobile):** p75 field LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 (web.dev "good" thresholds).\[35\] Lighthouse mobile ≥85 on Home/PDP. JS ≤150 KB compressed per template; no jQuery; ≤2 font files on first view. Images via `image_url` + `image_tag` with `widths`/`sizes` and explicit dimensions; hero `fetchpriority="high"`, others lazy. Video: poster, `preload="none"`, click-to-play.

**Accessibility (WCAG 2.2 AA):** contrast 4.5:1 text / 3:1 UI; sticky ATC must not obscure focus (2.4.11); targets ≥24×24 px (2.5.8); keyboard-operable drawer, accordion and variant picker; `aria-live` cart updates; alt text; reduced motion; skip link; labelled forms.

**SEO:** JSON-LD for Product (per-market offers, availability, sku, brand), AggregateRating/Review (real reviews only), FAQPage (visible only), Organization (sameAs from real socials, contactPoint), BreadcrumbList, Article. Titles ≤60 chars, descriptions ≤155; one H1; canonicals; Shopify sitemap submitted to Search Console and Bing; 301s for old/duplicate URLs; 2 posts/month.

**Analytics:** GA4 ecommerce events via the Google channel; custom Customer Events pixel for `lead_magnet_submit`, `report_download`, `comparison_view`, `sticky_atc_click`, `404_view`; Meta Pixel + CAPI and TikTok via native apps; UTMs; consent-gated.

**Legal/compliance:** claims register; AU Spam Act 2003 (consent, unsubscribe) and ACL statement; US CAN-SPAM, TCPA opt-in for SMS, CCPA link if applicable; consent before marketing pixels; FTC endorsement/review rules (no fake or undisclosed incentivised reviews).

**Security:** no secrets in the repo (Theme Access password only in `.env`/CI secrets); 2FA on Shopify and GitHub; least-privilege staff; app permission review; Dependabot; no Admin API tokens in theme code.

## B12. Robustness & scalability
- **Traffic spikes:** Shopify hosting scales; client-side apps are the risk. Lazy-load widgets below the fold; nothing blocking in `<head>`.
- **App bloat:** ≤7 apps, each justified in `docs/APPS.md`; audit leftover scripts and app embeds.
- **Inventory:** low-stock text (≤10) only from real tracked inventory, never for untracked dropship SKUs; sold out → disabled ATC + Klaviyo "Notify me"; no preorders in v1.
- **Errors:** cart API failure → toast + retry; inline form errors; image placeholder fallback; missing metafield → section hides.
- **Edge cases:** no delivery metafield for a market → hide estimator, link shipping page; currency rounding; long variant names; JS disabled → cart page; ad blockers don't break layout; 0 reviews → hide stars.

## B13. Success metrics & KPIs
| KPI | Definition | Target (60 days) | Source |
|---|---|---|---|
| Conversion rate | Orders / sessions | +40% vs baseline, floor 2.0% | Shopify |
| PDP ATC rate | ATC / PDP views | ≥8% | GA4 |
| Checkout completion | Purchases / begin_checkout | ≥45% | GA4 |
| AOV | Revenue / orders | +15% | Shopify |
| PDP mobile bounce | GA4 | ≤55% | GA4 |
| Email capture | Signups / sessions | ≥3% | Klaviyo |
| Report downloads | per PDP view | Track (trust proxy) | GA4 |
| Refund rate | Refunds / orders | ≤5% | Shopify |
| "Where is my order" tickets | per 100 orders | −50% | Inbox |
| CWV | p75 mobile | All "good" | CrUX/PSI |

*Targets are internal goals, not industry benchmarks; re-set after baseline.*

## B14. Roadmap, requirements & acceptance criteria
Priority: P0 = launch-blocking, P1 = launch, P2 = post-launch.

**Phase 0: Setup & Audit**
- **REQ-001 (P0)** Repo + tooling. *AC:* `.gitignore`, `.env.example`, `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, `.claude/skills/` exist; `git log` shows no `.env`; `shopify theme dev` runs on a development theme.
- **REQ-002 (P0)** Baseline. *AC:* `docs/BASELINE.md` has dated last-30-day CVR, ATC, AOV, bounce and mobile PSI for Home/PDP.
- **REQ-003 (P0)** Content audit. *AC:* `grep -ri "homesolve\|\[7-14\]\|\[support email\]\|lorem"` across theme, pages, policies and product data returns 0 hits; duplicate product links redirected.
- **REQ-004 (P0)** Product verification (OQ-1). *AC:* photos of both faces and underside on file; supplier spec confirms material; lab PDF uploaded, or the proof section stays hidden and "lab report" claims are removed everywhere.

**Phase 1: Foundation**
- **REQ-010 (P0)** Horizon installed unpublished, mapped to §B7 tokens. *AC:* tokens in settings/CSS variables; contrast checks pass.
- **REQ-011 (P0)** §B11 metafield/metaobject definitions. *AC:* definitions exist with sample entries; sections hide when empty.
- **REQ-012 (P0)** Header/footer/announcement/nav per §B8. *AC:* social icons only for non-empty metafields; keyboard nav works; real email in footer.

**Phase 2: Core conversion pages**
- **REQ-020 (P0)** PDP §B9.2 (19 sections). *AC:* Given a 375px viewport, when the user scrolls past the ATC, then the sticky ATC appears and adds the selected variant; facts/reports/knife/nickel sections render from metaobjects; comparison has ≥9 rows with source links.
- **REQ-021 (P0)** Bundles. *AC:* correct SKUs/discount added; savings in market currency.
- **REQ-022 (P0)** Delivery estimator. *AC:* AU and US dates = today + processing + transit (business days), matching the shipping page.
- **REQ-023 (P0)** Cart drawer §B9.11. *AC:* add/update/remove without reload; upsell adds the Care Kit; `aria-live` announces changes; empty state renders.
- **REQ-024 (P0)** Homepage §B9.1. *AC:* hero LCP image preloaded; no slider; reviews hidden when <3.

**Phase 3: Supporting pages**
- **REQ-030 (P1)** Collections · **REQ-031 (P1)** Microplastics 101 + 3 articles · **REQ-032 (P1)** Our Standard · **REQ-033 (P1)** About · **REQ-034 (P0)** FAQ · **REQ-035 (P0)** Shipping/Returns/Guarantee · **REQ-036 (P1)** Contact · **REQ-037 (P1)** Track · **REQ-038 (P1)** 404 · **REQ-039 (P0)** Legal.
- *AC (all):* section order matches spec; no placeholders; every claim in `CLAIMS_REGISTER.md`; page and policy text identical.

**Phase 4: Apps, tracking, SEO**
- **REQ-040 (P0)** Approved apps, logged in `docs/APPS.md`. **REQ-041 (P0)** Markets AU/US. **REQ-042 (P0)** Consent + native pixels. *AC:* with consent denied, Meta and TikTok fire no marketing events (Pixel Helper / Tag Assistant). **REQ-043 (P1)** Schema. *AC:* Rich Results Test valid for Product, FAQPage, Organization. **REQ-044 (P1)** Klaviyo flows. **REQ-045 (P1)** Redirects + sitemap submitted.

**Phase 5: QA & Launch**
- **REQ-050 (P0)** Performance. *AC:* Lighthouse mobile ≥85 on Home/PDP/Collection; lab LCP ≤2.5 s; CLS ≤0.1.
- **REQ-051 (P0)** Accessibility. *AC:* axe 0 critical/serious; manual keyboard pass on drawer/PDP; screen-reader spot check.
- **REQ-052 (P0)** Cross-device. *AC:* 360/390/768/1024/1440 px on iOS Safari, Android Chrome, desktop Chrome/Firefox/Safari; AU and US test orders.
- **REQ-053 (P0)** Compliance. *AC:* a human signs off the claims register.
- **REQ-054 (P0)** Launch. *AC:* the owner (not the agent) publishes; previous theme kept unpublished for rollback; 72h monitoring.

**Phase 6: Post-launch CRO (P2):** A/B hero copy, bundle default, comparison placement; "Steel or wood for you?" quiz; titanium SKU evaluation (OQ-3).

**Definition of Done (every REQ):** (1) all ACs verified with evidence in `docs/PROGRESS.md`; (2) `shopify theme check` 0 errors; (3) tested at 375px and 1440px; (4) no console errors; (5) no unapproved app/script; (6) copy passes `compliant-copy`; (7) committed on a feature branch, PR links the REQ ID; (8) pushed to a development/unpublished theme with preview link shared.

## B15. Risks, assumptions, open questions
| Risk | Impact | Mitigation |
|---|---|---|
| Board has a plastic face/feet | Positioning invalid | REQ-004 gate; change SKU |
| No credible lab report | Trust layer collapses; ACCC exposure | Commission SGS/Intertek/Bureau Veritas composition + food-contact test (OQ-2) |
| 7–14 business-day delivery | Abandonment, chargebacks | Show honestly; evaluate AU/US warehouse stock |
| Titanium "nickel" attacks | Objection | Transparent disclosure + comparison; consider titanium SKU |
| Knife-wear returns | Refunds | Pre-purchase expectations; care guide in box/email |
| Agent edits live theme or leaks a token | Outage/security | Part D rules; no `--allow-live`; secret scanning |
| App bloat | CWV failure | ≤7 apps; audit |

**Assumptions:** Shopify Basic or higher; owner supplies real email, socials and founder story; supplier provides batch samples; legal entity known.

**Open questions (agent MUST stop and ask; never invent answers):** OQ-1 exact construction (faces, feet, packaging) · OQ-2 lab budget/timeline, existing reports · OQ-3 add titanium or wood? · OQ-4 accessories/Care Kit contents · OQ-5 founder identity/photo · OQ-6 "SafePrep" trademark status · OQ-7 real delivery ranges per market · OQ-8 real social accounts · OQ-9 return address and who pays return shipping · OQ-10 are existing reviews genuine?

---

# PART C — Execution Guide for the Agent

## C1. How to read and execute this PRD
1. Read the whole PRD once, top to bottom, then `AGENTS.md`.
2. Generate `docs/TASKS.md` from §B14: one checkbox per REQ, sub-tasks ≤1 hour.
3. Execute phases 0→5 in order; a phase starts only when the previous phase's P0 items meet the DoD.
4. **Checkpoint** at each phase end: summary, AC evidence, preview link, open questions; wait for human approval.
5. Per task, load only the relevant PRD section plus the matching skill.
6. Log every session in `docs/PROGRESS.md` (date, REQ, changes, verification, next step).

## C2. Repo layout
```
/ (theme root: assets/ blocks/ config/ layout/ locales/ sections/ snippets/ templates/)
AGENTS.md  CLAUDE.md  .gitignore  .env.example  .theme-check.yml  shopify.theme.toml
.cursor/rules/*.mdc
.claude/skills/{shopify-theme-dev,section-builder,perf-a11y-check,compliant-copy}/SKILL.md
docs/{PRD.md,TASKS.md,PROGRESS.md,BASELINE.md,CLAIMS_REGISTER.md,APPS.md}
.github/workflows/theme-check.yml
```

---

# PART D — Agent Rules & Skills Files (copy verbatim)

## D1. `AGENTS.md` (repo root; Cursor, Codex, Copilot)
```markdown
# AGENTS.md — Rosaea Shopify Theme

## Read first
1. docs/PRD.md (full, once) → docs/TASKS.md → docs/PROGRESS.md (last entry).
2. One REQ at a time, in phase order. Stop at phase checkpoints for human approval.

## Stack
Shopify OS 2.0, Horizon base theme, Liquid, JSON templates, theme blocks, vanilla JS (web components),
CSS custom properties. Node >=22.12, Git >=2.28, Shopify CLI.

## Commands
- Dev:   shopify theme dev --store $SHOPIFY_FLAG_STORE
- Lint:  shopify theme check --fail-level error
- Stage: shopify theme push --unpublished   (or --theme "$STAGING_THEME_NAME")
- Share: shopify theme share
- Pull:  shopify theme pull --development

## MUST
- Work only on a development or unpublished theme. NEVER use --allow-live, --publish, or edit the live theme.
- One git branch per REQ (feat/REQ-020-pdp), small commits, conventional messages.
- Run shopify theme check before every commit; 0 errors.
- Test at 375px and 1440px; check the console.
- Verify every acceptance criterion and log evidence in docs/PROGRESS.md before marking done.
- Hide a section when its metafield/metaobject data is empty. Never render placeholder or bracket text.
- Use the compliant-copy skill for any customer-facing text.
- Use image_url/image_tag with widths, sizes, explicit dimensions, lazy below the fold.

## MUST NOT
- Commit .env, tokens, passwords or customer data; hardcode Storefront/Admin API tokens.
- Install/uninstall/configure apps, or change Markets, payments, policies or prices without written approval.
- Delete or modify orders, customers, products or metafield definitions without approval.
- Run destructive commands (theme delete, git push --force, git reset --hard on shared branches) without asking.
- Invent facts: lab results, delivery times, reviews, emails, social URLs. Ask (PRD Open Questions).
- Add tracking scripts to theme.liquid; analytics go through Customer Events/native apps.

## Done = PRD §B14 Definition of Done.
```

## D2. `CLAUDE.md` (repo root; Claude Code)
```markdown
# CLAUDE.md
@AGENTS.md

## Claude Code specifics
- Skills in .claude/skills/: shopify-theme-dev (any theme work), section-builder (sections/blocks),
  perf-a11y-check (before marking a REQ done), compliant-copy (any customer-facing text).
- Before editing, state the REQ ID and a 3–5 bullet plan. After editing, run checks and append to docs/PROGRESS.md.
- Ask before any remote-store command other than `shopify theme dev` and `shopify theme push --unpublished`.
- Keep context small: open only the files and PRD sections needed for the current task.
```

## D3. `.cursor/rules/` (must be `.mdc`)
`.cursor/rules/00-core.mdc`
```markdown
---
description: Core safety and workflow rules for the Rosaea Shopify theme
alwaysApply: true
---
Follow AGENTS.md. Never edit or push to the live theme. Never commit secrets. One REQ per branch.
Run `shopify theme check` before commits. Verify acceptance criteria and log to docs/PROGRESS.md.
Ask before installing apps or doing anything destructive.
```
`.cursor/rules/10-liquid.mdc`
```markdown
---
description: Liquid section/block conventions
globs: ["sections/**/*.liquid", "blocks/**/*.liquid", "snippets/**/*.liquid"]
alwaysApply: false
---
- Every section has a {% schema %} with name, settings, blocks (accept @app where relevant) and presets.
- Read data from metaobjects/metafields in namespace `rosaea`; wrap output in `{% if %}` so empty data hides the section.
- No inline <script> over 20 lines; JS in assets/*.js as deferred modules. Use design-token CSS variables.
- Semantic headings, <button> for actions, aria-expanded on accordions, alt text from image.alt.
```
`.cursor/rules/20-copy.mdc`
```markdown
---
description: Compliance rules for customer-facing copy (ACCC/FTC)
globs: ["templates/**/*.json", "locales/**/*.json", "sections/**/*.liquid"]
alwaysApply: false
---
Forbidden: "microplastic-free" (absolute), "toxin-free", "medical-grade", "FDA-approved", "antibacterial",
"zero leaching", "hypoallergenic", "knife-safe", any health-outcome claim, fake urgency.
Every factual claim must exist in docs/CLAIMS_REGISTER.md. Qualify ("estimated", "in one 2023 study").
```

## D4. `.gitignore`
```gitignore
.env
.env.*
!.env.example
*.pem
.shopify/
node_modules/
npm-debug.log*
.DS_Store
Thumbs.db
.idea/
.vscode/*
!.vscode/extensions.json
lighthouse-reports/
*.log
```
*Note:* keep `config/settings_data.json` tracked but handle it carefully; the GitHub integration and theme editor overwrite it.

## D5. `.env.example`
```bash
# Copy to .env (never commit .env). Shopify CLI reads SHOPIFY_FLAG_* and SHOPIFY_CLI_THEME_TOKEN.
SHOPIFY_FLAG_STORE=rosaea.myshopify.com
# Theme Access password (CI/non-interactive only; locally prefer interactive CLI login)
SHOPIFY_CLI_THEME_TOKEN=
STAGING_THEME_NAME=rosaea-staging
```

## D6. `.github/workflows/theme-check.yml`
```yaml
name: theme-check
on: [pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '22.12' }
      - run: npm install -g @shopify/cli@latest
      - run: shopify theme check --fail-level error
```

## D7. Skills (place at `.claude/skills/<name>/SKILL.md`)

**`.claude/skills/shopify-theme-dev/SKILL.md`**
```markdown
---
name: shopify-theme-dev
description: Use for any Shopify theme work on Rosaea - dev server, pushing to unpublished themes, theme check, git branching, safe store interaction.
---
# Shopify theme development (safe workflow)
1. `git checkout -b feat/REQ-xxx-short-name` from main.
2. `shopify theme dev --store $SHOPIFY_FLAG_STORE` (development theme; deleted after 7 days idle).
3. Edit; hot-reload preview in Chrome; check 375px and 1440px.
4. `shopify theme check --fail-level error`; fix all errors (`-a` only for safe autocorrections; review the diff).
5. Small commits: `feat(pdp): add material-facts section (REQ-020)`.
6. `shopify theme push --unpublished` (or `--theme "$STAGING_THEME_NAME"`), then `shopify theme share`.
7. Log to docs/PROGRESS.md: REQ, files, AC evidence, preview URL, next step.
Never: --allow-live, --publish, theme delete, live-theme code editor, committing .env.
If the CLI asks for a theme, choose a development/unpublished one. If unsure, stop and ask.
```

**`.claude/skills/section-builder/SKILL.md`**
```markdown
---
name: section-builder
description: Use when creating or modifying Shopify sections, theme blocks, JSON templates, or metaobject-driven content for Rosaea.
---
# Section / block builder
- File: sections/<kebab-name>.liquid or blocks/<kebab-name>.liquid; one responsibility per file.
- Schema: name, tag, class, settings with defaults, blocks (include {"type":"@app"} if apps may inject), presets.
- Data: metaobjects rosaea.material_facts, test_report, comparison_row, faq_item. Guard output:
  {% if product.metafields.rosaea.material_facts.value %} … {% endif %}
- Markup: semantic HTML, one H2 per section, <th scope> in tables, <details>/<summary> or button+aria-expanded.
- Styles: CSS variables only; scoped by section class; no !important.
- JS: web component in assets/<name>.js, loaded deferred only when the section is present.
- Images: {{ image | image_url: width: 1200 | image_tag: widths: '400,800,1200', sizes: '(min-width: 990px) 50vw, 100vw', loading: 'lazy' }}
- Add to the JSON template in PRD §B9 order. Verify it renders empty-safe.
```

**`.claude/skills/perf-a11y-check/SKILL.md`**
```markdown
---
name: perf-a11y-check
description: Use before marking any REQ done, to verify performance budgets, Core Web Vitals, WCAG 2.2 AA accessibility, and responsive behaviour.
---
# Performance & accessibility gate
Performance (mobile):
- Lighthouse on Home/PDP/Collection preview: Performance >= 85, LCP <= 2.5s, CLS <= 0.1, low TBT (field INP <= 200ms).
- Hero image fetchpriority="high", not lazy; all others lazy with width/height.
- New JS <= 150KB compressed per template; no render-blocking third-party scripts in <head>.
Accessibility:
- axe: 0 critical/serious. Contrast >= 4.5:1 text, 3:1 UI.
- Keyboard: header, variant picker, ATC, sticky ATC, cart drawer (focus trap, Esc closes, focus returns).
- Sticky elements must not obscure focus (2.4.11). Targets >= 24x24px (2.5.8).
- aria-live polite cart announcements; meaningful alt or alt=""; prefers-reduced-motion respected.
Responsive: 360, 390, 768, 1024, 1440px; no horizontal scroll; no console errors.
Record scores and screenshot paths in docs/PROGRESS.md.
```

**`.claude/skills/compliant-copy/SKILL.md`**
```markdown
---
name: compliant-copy
description: Use when writing or editing any customer-facing text for Rosaea (product copy, ads, emails, FAQs, blog) to keep microplastics and health claims ACCC/FTC compliant.
---
# Compliant copy for anti-microplastics claims
ACCC 8 principles: accurate; evidence-backed; don't omit important info; qualifications next to the claim;
no broad unqualified claims; plain language; visuals must not mislead; be open about your transition.
FTC: health claims need competent and reliable scientific evidence (generally RCTs); testimonials count as our claims.
Process:
1. List each factual claim. Check docs/CLAIMS_REGISTER.md; if missing → remove or flag "NEEDS EVIDENCE".
2. Replace absolutes: "microplastic-free" → "no plastic in the cutting surface"; "toxin-free" → a specific verified fact.
3. Cite Yadav et al. 2023 (Environ. Sci. Technol.) as an *estimate* from a lab study; never extrapolate to health harm.
4. Disclose trade-offs: steel wears knife edges faster than wood; 304 contains ~8-10.5% nickel.
5. Banned: toxin-free, medical-grade, FDA-approved, antibacterial, zero leaching, hypoallergenic, knife-safe, detox,
   hormone/cancer/fertility claims, fake scarcity, "only real/only safe board".
6. AU guarantee copy adds: "in addition to your rights under the Australian Consumer Law."
7. Output: revised copy + table of claims → evidence → status.
```

## D8. Install instructions
1. Create the files above at the stated paths; commit on `chore/REQ-001-agent-setup`.
2. Claude Code detects `.claude/skills/` automatically; invoke manually with `/shopify-theme-dev` etc.\[10\]
3. Cursor loads `.cursor/rules/*.mdc` and reads `AGENTS.md` natively.\[7\]
4. Copy this PRD to `docs/PRD.md`; create empty `docs/PROGRESS.md`, `docs/CLAIMS_REGISTER.md`, `docs/APPS.md`.

## D9. Full technology list
Shopify (OS 2.0, Horizon, Markets, Checkout editor, Customer Events, Search & Discovery, Bundles, Customer Privacy), Liquid, JSON templates, theme blocks, metafields/metaobjects, Shopify CLI, Theme Check, Node.js ≥22.12, npm, Git ≥2.28, GitHub (Shopify GitHub integration, Actions, Dependabot), Claude Code / Cursor / Codex, Lighthouse / PageSpeed Insights / CrUX, axe DevTools, Rich Results Test, Search Console, GA4, Meta Pixel + CAPI, TikTok Pixel, Klaviyo, Judge.me, Parcel Panel/AfterShip, existing dropship app, Prettier (Liquid plugin).

## Caveats
- I couldn't load rosaea.com during research, so the current-site problems come from your brief and are unverified. REQ-003 confirms them.
- Some figures are vendor-sourced (steel hardness via Houseland) or brand-reported (Caraway's uplift); treat them as indicative.
- KPI targets are internal goals, not benchmarks.
- This is not legal advice. Have an AU/US consumer-law reviewer sign off the claims register (REQ-053).

## Sources

1. [The Analytics Engineer's Guide to Writing PRDs - by Jo](https://shiftwithjo.substack.com/p/the-analytics-engineers-guide-to)
2. [How to Write a Product Requirements Document (PRD)](https://acta.ai/blogs/how-to-write-a-product-requirements-document)
3. [PRD Writing Rules — AI agent instructions — Markdowners](https://markdowners.com/m/markdowners/prd-writing-rules)
4. [Spec-driven development with AI: Get started with a new open source toolkit - The GitHub Blog](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/)
5. [Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned](https://arxiv.org/pdf/2603.05344)
6. [The EPIC Framework for Spec-Driven Development](https://arxiv.org/pdf/2610.07534)
7. [Cursor Rules vs CLAUDE.md vs AGENTS.md (2026)](https://techsy.io/en/blog/cursor-rules-vs-claude-md)
8. [Cursor Rules Best Practices: .mdc Examples, AGENTS.md & Team Rules (2026)](https://www.morphllm.com/cursor-rules-best-practices)
9. [Cursor Rules: Project Rules, .mdc Files, and AGENTS.md · Taku](https://taku.ai/blog/cursor-rules)
10. [Claude Code Skills: What They Are and How to Write One](https://chudi.dev/blog/claude-code-skills)
11. [Claude Skills Tutorial: Build Your First Skill](https://techsy.io/en/blog/claude-skills-tutorial)
12. [Claude Code Skills: SKILL.md, Plugins, and Subagents — A Complete Guide (2026)](https://www.claudemap.org/en/guides/claude-code-skills-guide)
13. [Non-Stick Ceramic-Coated Large Glass Container](https://us.carawayhome.com/products/food-storage-trio?color=gray)
14. [Mini Microplastic-Free Bundle](https://store.carawayhome.com/products/mini-microplastic-free-bundle)
15. [SGS-Lab Tested & FDA-Compliant, This 99.89% Pure Titanium Cutting Board is Antibacterial, Knife-Safe, Odorless, and Built to Last Forever](https://www.stacksocial.com/sales/taima-pure-titanium-cutting-board-large-18-x-12)
16. [Taima Pure Titanium Cutting Board V2 - Thriving Sustainably](https://thrivingsustainably.com/directory/taima-pure-titanium-v2/)
17. [Article-v2-ca](https://taimatitanium.com/pages/article-v2-ca)
18. [Life Without Plastic](https://lifewithoutplastic.com/index.php?lang=en&limitstart=20)
19. [31 Zero Waste Online Stores To Reduce Your Plastic Use - The Eco Hub](https://theecohub.com/zero-waste-online-stores/)
20. [The Basics: 10 Tips for Plastic-Free Living](https://lifewithoutplastic.com/pages/the-basics-10-tips-for-plastic-free-living)
21. [Inside a Powerful New Campaign to "Unplastic" Our Homes and Daily Routines](https://sustainablebrands.com/read/inside-a-powerful-new-campaign-to-unplastic-our-homes-and-daily-routines)
22. [Official Shop of The Plastic Detox Netflix Documentary](https://www.grove.co/pages/unplastic-shop)
23. [The Plastic Detox Netflix Documentary](https://opsociety.org/theplasticdetox/)
24. [Gimme the Good Stuff](https://gimmethegoodstuff.org/)
25. [Best Non-Toxic Cutting Boards: Safe Materials 2026 - Gimme the Good Stuff](https://gimmethegoodstuff.org/blogs/guides-and-product-reviews/what-is-the-best-non-toxic-cutting-board)
26. [Titan's Kitchen](https://titanskitchen.com/)
27. [V2 Prime](https://siraatskitchen.com/pages/v2-prime)
28. [What Does a Stainless Steel Cutting Board Do to Knife Edges?](https://thehouseland.com/blogs/kitchen/stainless-steel-cutting-board-knives)
29. [Best Non-Toxic Cutting Boards (No Microplastics)](https://www.implasticfree.com/non-toxic-cutting-boards-no-microplastics/)
30. [Wood vs Plastic Cutting Board: Which Sheds Fewer Microplastics? (2026 Data)](https://getplasticproof.com/blog/wood-vs-plastic-cutting-board)
31. [Cutting boards can produce microparticles when chopping veggies](http://sciencedaily.com/releases/2023/06/230601155739.htm)
32. [The Release of Nickel from Stainless Steel into Cooked Foods By](https://ir.library.oregonstate.edu/downloads/hq37vq30m)
33. [FTC Revises Health Products Compliance Guidance // Cooley // Global Law Firm](https://www.cooley.com/news/insight/2023/2023-03-02-ftc-revises-health-products-compliance-guidance)
34. [ICYMI: A New Year and New Guidance From FTC on ‘Health Products’ Advertising - Manatt, Phelps & Phillips, LLP](https://www.manatt.com/insights/newsletters/client-alert/icymi-a-new-year-and-new-guidance-from-ftc-on)
35. [Web Vitals | Articles | web.dev](https://web.dev/articles/vitals)
36. [ACCC Releases 8 Principles to Guide Businesses' Environmental Claims — GECA](https://www.geca.eco/blog/news-and-events/accc-releases-8-principles-to-guide-businesses-environmental-claims)
37. [Horizon - the new Shopify default theme - Posstack.com](https://posstack.com/blog/shopify-horizon-theme)
38. [Shopify Horizon vs Dawn in 2026: Migrate or Stay?](https://kaspianfuad.com/blog/shopify-horizon-vs-dawn-migration-2026/)
39. [Shopify Horizon Theme Review (2026): Features, Ratings & Who It's For](https://pagefly.io/blogs/shopify/shopify-horizon-theme)
40. Shopify
41. <https://shopify.dev/docs/storefronts/themes/tools/github.md>
