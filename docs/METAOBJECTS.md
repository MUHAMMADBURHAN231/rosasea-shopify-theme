# Metafields & metaobjects (`rosaea` namespace)

Definitions per PRD **§B11**, with v1.1 notes. **Empty data → section hidden** — never show placeholders or bracket text.

**Sample data:** Dev/unpublished store only. Prefix display titles with `[DEV SAMPLE]` and delete before launch.

---

## Overview

| Definition | Storage | Attached to |
|---|---|---|
| `material_facts` | Metaobject (single per product) | Product metafield reference |
| `test_report` | Metaobject list | Product |
| `comparison_row` | Metaobject list | Product (or shop-level PDP set) |
| `faq_item` | Metaobject list | Shop and/or product |
| `policy_snippet` | Metaobject | Shop — keyed snippets for policies/pages |
| `market_delivery` | Shop metafield (JSON) | Shop |
| `social_links` | Shop metafields (url) | Shop |

Create definitions in **Settings → Custom data** with handle prefix consistent with Shopify namespace **`rosaea`**.

---

## `material_facts`

**Type:** Metaobject  
**Product metafield:** `product.metafields.rosaea.material_facts` → metaobject reference

| Field key | Type | Description |
|---|---|---|
| `grade` | Single line text | e.g. `304 (18/8)` |
| `cr_pct` | Single line text | Chromium ~18–20% |
| `ni_pct` | Single line text | Nickel ~8–10.5% |
| `thickness_mm` | Number (decimal) | Board thickness |
| `dims` | Single line text | L × W (and optional H) |
| `weight_g` | Number (integer) | Weight in grams |
| `feet_material` | Single line text | Underside/feet — critical for OQ-1 |
| `dishwasher_safe` | Boolean | Only true if verified |
| `origin` | Single line text | Country/region of manufacture |
| `finish` | Single line text | e.g. brushed |

**Liquid guard:** `{% if product.metafields.rosaea.material_facts.value %}`

---

## `test_report`

**Type:** Metaobject list  
**Product metafield:** `product.metafields.rosaea.test_reports` → list of references

| Field key | Type | Description |
|---|---|---|
| `lab_name` | Single line text | Testing laboratory |
| `report_no` | Single line text | Report / certificate number |
| `date` | Date | Report date |
| `scope` | Multi-line text | What was tested (batch, SKU) |
| `standard` | Single line text | e.g. LFGB, FDA 21 CFR reference |
| `sample` | Single line text | Sample ID / description |
| `file` | File | PDF |
| `plain_summary` | Multi-line text | What the report does and doesn't prove |

Launch-without-lab: **no entries** → accordion/section omitted; remove lab claims sitewide.

---

## `comparison_row`

**Type:** Metaobject list  
**Product metafield:** `product.metafields.rosaea.comparison_rows` → list of references

| Field key | Type | Description |
|---|---|---|
| `attribute` | Single line text | Row label (e.g. "Knife wear") |
| `plastic` | Multi-line text | Plastic column cell copy |
| `wood` | Multi-line text | Wood column |
| `titanium` | Multi-line text | Titanium column |
| `rosaea` | Multi-line text | SafePrep / Rosaea column |
| `plastic_source_url` | URL | **v1.1:** source for plastic cell |
| `wood_source_url` | URL | Source for wood cell |
| `titanium_source_url` | URL | Source for titanium cell |
| `rosaea_source_url` | URL | Source for Rosaea cell (spec, lab, or internal doc) |

Legacy single `source_url` from v1.0 PRD table — **do not use**; every populated cell must have its own URL or leave cell empty with "—".

Minimum **9 rows** on PDP per REQ-020.

---

## `faq_item`

**Type:** Metaobject list  
**Metafields:** `shop.metafields.rosaea.faq_items` and/or product-scoped list

| Field key | Type | Description |
|---|---|---|
| `question` | Single line text | |
| `answer` | Multi-line text / rich text | Compliant-copy reviewed |
| `category` | Single line text | Product & materials · Knives · Health · Shipping · Returns · Orders |
| `products` | List of product references | Empty = global FAQ |

---

## `policy_snippet`

**Type:** Metaobject  
**Shop metafield:** `shop.metafields.rosaea.policy_snippets` → list or single keyed entries

| Field key | Type | Description |
|---|---|---|
| `key` | Single line text | Stable id, e.g. `shipping_au_transit`, `guarantee_step_1` |
| `body` | Multi-line text / rich text | Single source synced to page + Shopify policy where applicable |

---

## `market_delivery` (shop metafield JSON)

**Type:** JSON metafield on **Shop**  
**Key:** `shop.metafields.rosaea.market_delivery`

```json
{
  "AU": {
    "processing_min": 1,
    "processing_max": 3,
    "transit_min": 7,
    "transit_max": 14,
    "carrier": "Australia Post",
    "holidays": ["2026-12-25", "2026-12-26", "2027-01-01"]
  },
  "US": {
    "processing_min": 1,
    "processing_max": 3,
    "transit_min": 7,
    "transit_max": 14,
    "carrier": "USPS",
    "holidays": ["2026-11-27", "2026-12-25", "2027-01-01"]
  }
}
```

**Consumer:** Deferred `delivery-estimator.js` — adds **business days** only; skips dates in `holidays[]` per market. OQ-7 replaces min/max with real ops data.

---

## `social_links` (shop metafields)

Individual **URL** metafields on shop (namespace `rosaea`):

| Key | Type |
|---|---|
| `instagram` | url |
| `tiktok` | url |
| `facebook` | url |
| `pinterest` | url |
| `youtube` | url |

Theme: render icon **only** if metafield non-empty (OQ-8).

---

## REQ-011 acceptance

- [ ] All definitions created in admin
- [ ] `[DEV SAMPLE]` entries on dev theme only
- [ ] Theme sections tested with **empty** metafields (hidden) and **populated** (visible)
- [ ] Export definition JSON documented in `PROGRESS.md` when complete

---

## Holiday / business-day extension (v1.1)

Optional shop metafield `rosaea.holiday_calendar` may mirror JSON above if `market_delivery.holidays` per market is insufficient; prefer single JSON source in `market_delivery`.