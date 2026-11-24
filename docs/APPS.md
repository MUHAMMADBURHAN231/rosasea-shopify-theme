# Shopify apps & channels

**Policy:** Maximum **7 installable apps** at launch (PRD v1.1). Each install needs owner approval before REQ-040.

**Status:** **Pending approval** — list agreed in principle; not yet installed/configured on staging.

---

## App budget (counts toward the 7)

| # | Need | App | Role | REQ | Status |
|---|---|---|---|---|---|
| 1 | Reviews | **Judge.me** | App blocks, review schema, photo reviews | REQ-040 | Pending approval |
| 2 | Email / SMS | **Klaviyo** | Welcome, lead magnet, browse/cart abandon, post-purchase, winback | REQ-044 | Pending approval |
| 3 | Markets | **Shopify Markets** (native) | AU AUD, US USD; no currency converter app | REQ-041 | Pending approval |
| 4 | Order tracking | **Parcel Panel** *or* **AfterShip** | Track page, notifications, timeline | REQ-037 | Pending approval — pick one |
| 5 | Fulfilment | **Existing dropship app** (DSers / AutoDS / supplier — **do not switch** mid-redesign) | Inventory sync, supplier routing | — | Pending approval — confirm which |
| 6 | Merchandising | **Search & Discovery** + **Shopify Bundles** (native) | Complementary products, bundle SKUs — counted as **one slot** (both native) | REQ-021 | Pending approval |
| 7 | Consent / privacy | **Shopify Customer Privacy** banner | Gate marketing pixels; cookie preferences | REQ-042 | Pending approval |

**Total:** 7 slots used. Consent folded into Customer Privacy (no separate Consentmo/Pandectes unless owner replaces slot 7).

---

## Sales & marketing channels (native — not counted in the 7)

Install via **Shopify admin → Sales channels**, not as separate counted apps in the table above:

| Channel | Purpose | Notes |
|---|---|---|
| **Google & YouTube** | GA4 ecommerce, Merchant Center | REQ-042 |
| **Facebook & Instagram** | Meta Pixel + CAPI | Consent-gated; no pixels in `theme.liquid` |
| **TikTok** | TikTok Pixel | Consent-gated |

Customer Events / channel-native pixels only. UTMs on campaigns.

---

## Explicitly excluded at launch

- Third-party upsell / bundle apps (use native Bundles + Search & Discovery)
- Currency converter apps (Markets handles AU/US)
- Extra review apps (Judge.me only unless budget switches to Okendo — still 1 slot)
- Tracking scripts injected in theme code

---

## Audit checklist (REQ-040)

- [ ] App count ≤7 in **Settings → Apps**
- [ ] Each app justified in this file with owner initials + date
- [ ] App embeds reviewed for CLS/INP (lazy below fold)
- [ ] Permission review (least privilege)
- [ ] Leftover legacy app scripts removed from theme

---

## Owner approval

| Decision | Approved by | Date |
|---|---|---|
| 7-app stack as listed | — | — |
| Parcel Panel vs AfterShip | — | — |
| Dropship app name locked | — | — |