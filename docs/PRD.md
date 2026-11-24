# Rosaea Redesign PRD (working copy)

**Status:** v1.1 working spec for agents  
**Canonical full document:** [`Rosaea Redesign PRD v1.0_ Anti-Microplastics Kitchen Store on Shopify OS 2.0.md`](../Rosaea%20Redesign%20PRD%20v1.0_%20Anti-Microplastics%20Kitchen%20Store%20on%20Shopify%20OS%202.0.md) at repo root (~640 lines). Use this file for day-to-day execution; open the root PRD when you need full narrative, citations, Part C/D agent rules, or appendix links.

**Related docs:** `TASKS.md` · `PROGRESS.md` · `CLAIMS_REGISTER.md` · `APPS.md` · `DESIGN-REFERENCE.md` · `METAOBJECTS.md`

---

## v1.1 changelog (2026-11-24)

| Area | Change |
|---|---|
| Launch without lab report | Hero secondary CTA **"See material facts"** (not "See the lab report"). Proof strip **hides** the lab-report item when no published report. **Our Standard** shows **"Testing in progress"** until OQ-2 is satisfied. |
| PDP structure | **Material facts**, **test reports**, **knife care**, **nickel**, and **use & care** render in **accordions** with **in-page anchor nav**. **Comparison table** appears **before** honest trade-offs / "who it's for" content. |
| Hardness copy | **Plain-language comparison** only — do **not** mix HRC (knife steel) and HRB (annealed 304) in one table without explanation. Prefer qualitative "softer than knife steel; still harder on edges than wood." |
| Comparison sources | **Every competitor cell** (plastic, wood, titanium, Rosaea) must cite **its own** `source_url` — no single footnote for an entire row. |
| Apps | Hard cap **≤7** installable apps at launch; channel apps documented separately (see `APPS.md`). |
| REQ-003 | Content audit AC extended: **admin export** of pages, policies, and products included in grep scope (not theme files only). |
| Delivery estimator | **Business-day math** in deferred client JS; **shop holiday calendar** via `market_delivery` metafield JSON (skip non-shipping days). |
| Brand spelling | **Rosaea** everywhere (fix legacy typos). |
| Action color | `--color-action` **#BE513A** on white text meets **≥4.5:1** contrast (was **#C8553D** at ~4.35:1). |

All other v1.0 content in the root PRD remains authoritative unless superseded above.

---

## Executive summary

Rebuild **Rosaea** on Shopify **Horizon** as a proof-first, single-hero-product brand (SafePrep™ 304 stainless cutting board, AU + US). Fix broken trust signals (placeholders, inconsistent branding, thin PDP), then add evidence (lab report when available, material facts, honest comparisons) and education (Microplastics 101). Conversion comes from **documents and candour**, not louder health claims.

**Blocking gate (OQ-1):** Confirm both cutting faces and feet are not plastic/polypropylene before anti-microplastic positioning ships.

---

## Goals and non-goals

**Goals (60 days post-launch vs REQ-002 baseline)**

1. Sitewide CVR +40% relative (floor 2.0%).
2. PDP add-to-cart rate ≥8%.
3. AOV +15% via bundles and cart upsells.
4. Zero placeholder / wrong-brand strings (automated check).
5. Mobile CWV "good" at p75: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1.
6. Email capture ≥3% of sessions.

**Non-goals (v1):** Headless/Hydrogen, custom apps, subscriptions; markets beyond AU/US; health-outcome claims; blog migration beyond redirects; more than ≤4 accessory/bundle SKUs without approval (OQ-4).

---

## Positioning and messaging pillars

**Positioning:** *The prep surface with no plastic to shed. Documented, not just claimed.*

1. **No plastic in the cutting surface** — only if OQ-1 verified.
2. **Proof you can read** — batch lab report (lab name, number, date) when published; otherwise material-facts-led launch mode.
3. **Honest trade-offs** — harder on fine edges; when to keep wood.
4. **Built to last, easy to clean** — non-porous, dishwasher-safe if verified.
5. **Risk-free** — 100-day money-back, tracked shipping, real support email.

**Tone:** Calm, specific, science-literate; cite sources; use "may," "estimated," "in one study." No fear-mongering, fake urgency, or ALL-CAPS timers.

---

## Compliant claim language (summary)

Full table: root PRD **§B6**. Claims map to `CLAIMS_REGISTER.md` (claim → evidence → owner → review date).

| Can say (with evidence on file) | Cannot say |
|---|---|
| "No plastic in the cutting surface" (if OQ-1 verified) | "Microplastic-free" (absolute) |
| Yadav 2023 **estimate** with link | Cancer/hormone/disorder claims |
| "304 (18/8); composition verified by [Lab], #[x], [date]" | "Medical-grade," "FDA-approved," "100% toxin-free," "zero leaching" |
| Food-contact tested to [standard] — see report | "Antibacterial," unqualified "healthier/safer" |
| Knife edges wear faster than on wood; care tips | "Knife-safe," "won't dull knives" |
| Contains nickel; consult doctor if allergic | "Hypoallergenic" |
| 100-day guarantee + ACL rights preserved | Wording that excludes statutory rights |

Testimonials cannot exceed what Rosaea can substantiate (FTC). Reviews unedited. Visuals must not imply false certifications (ACCC).

---

## Page section order summaries (§B9)

Section order is **binding** unless v1.1 notes below apply.

### Homepage (B9.1)

Hero → proof strip (lab item conditional) → problem + Yadav cite → featured product → comparison teaser → Rosaea Standard → reviews (≥3) → trade-offs → education rail → lead magnet → FAQ (top 5) → footer. Hero LCP image, no slider. v1.1: hero CTA **"See material facts"**; lab strip item hidden without report.

### Product page — SafePrep PDP (B9.2)

**Above fold:** Gallery → title/rating → price → benefit bullets → size → bundles → ATC → delivery estimator → guarantee/shipping/lab chips.  
**Below fold (v1.1 order/UX):** Anchor nav → accordions: material facts, test reports (hidden if empty), knife care, nickel, use & care → **comparison table** (≥9 rows, per-cell sources) → trade-offs / who it's for → reviews → PDP FAQ → guarantee → complementary products → sticky ATC.

### Other templates (abbreviated)

| Page | Key sections |
|---|---|
| Collections (B9.3) | Hero, filters (>8 products), cards, education tile @4, FAQ + SEO footer |
| Microplastics 101 (B9.4) | Hub + article clusters; uncertainty box; swaps; lead magnet; sources |
| Our Standard (B9.5) | Sell criteria; reports table; PDF; v1.1 "Testing in progress" when no report |
| About (B9.6) | Founder (OQ-5), fulfilment transparency, values, contact |
| FAQ (B9.7) | Grouped `faq_item` accordions, search |
| Shipping / Returns / Guarantee (B9.8) | `market_delivery` + `policy_snippet`; ACL statement |
| Contact (B9.9) | Real email, form, business details |
| Track (B9.10) | App lookup + timeline + contact fallback |
| Cart drawer (B9.11) | AJAX updates, free-shipping bar, Care Kit upsell, `aria-live` |
| Checkout / 404 / legal (B9.12) | Branded checkout; 404 with search; policies human-reviewed |

---

## Tech stack

| Layer | Choice |
|---|---|
| Commerce | Shopify Online Store 2.0, **Horizon** base theme (theme blocks, JSON templates) |
| Markets | Shopify Markets native — AU (AUD), US (USD) |
| Content data | Metafields/metaobjects namespace **`rosaea`** (see `METAOBJECTS.md`) |
| Frontend | Liquid, CSS custom properties, vanilla JS (web components), deferred scripts |
| Tooling | Node ≥22.12, Git ≥2.28, Shopify CLI, Theme Check, Lighthouse/axe |
| Analytics | GA4 (Google channel), Customer Events custom events; Meta/TikTok via **native channel apps** (consent-gated) |
| Email | Klaviyo |
| Reviews | Judge.me |
| Tracking | Parcel Panel or AfterShip |
| Fulfilment | Existing dropship app (unchanged mid-redesign) |
| Merchandising | Search & Discovery + Shopify Bundles (native) |
| Consent | Shopify Customer Privacy banner |

**Agent constraints:** Work only on development/unpublished themes; never `--allow-live` or publish live; no secrets in repo; ≤7 apps (see `APPS.md`).

---

## Open questions (stop and ask — do not invent)

| ID | Question |
|---|---|
| OQ-1 | Exact construction: both faces, feet, packaging — plastic-free? |
| OQ-2 | Lab budget/timeline; existing reports for batch |
| OQ-3 | Add titanium or wood SKU? |
| OQ-4 | Accessories / Care Kit contents |
| OQ-5 | Founder identity / photo |
| OQ-6 | SafePrep™ trademark status |
| OQ-7 | Real delivery ranges per market |
| OQ-8 | Real social accounts |
| OQ-9 | Return address; who pays return shipping |
| OQ-10 | Are existing reviews genuine? |

**Definition of Done (every REQ):** Root PRD **§B14** — ACs verified in `PROGRESS.md`, `shopify theme check` 0 errors, 375px + 1440px, no console errors, compliant copy, feature branch + preview on unpublished theme.