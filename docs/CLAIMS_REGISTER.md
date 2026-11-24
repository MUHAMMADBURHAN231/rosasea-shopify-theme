# Claims register

Customer-facing factual claims MUST map here before publish. Review quarterly or when SKU/supplier/lab evidence changes. Align with PRD **§B6** and **§A4**.

**Columns:** claim · allowed wording · evidence · status · owner · review date

| Claim | Allowed wording | Evidence | Status | Owner | Review date |
|---|---|---|---|---|---|
| Plastic boards shed microparticles | "A 2023 study **estimated** plastic cutting boards can shed tens of millions of microparticles per year" + link; never imply personal health outcome | Yadav et al. 2023, *Environ. Sci. Technol.* 57(22):8225–8235. DOI [10.1021/acs.est.3c01945](https://doi.org/10.1021/acs.est.3c01945) — lab/modelled exposure, not a health claim; wood also shed particles in the study | **Approved** (estimate framing) | Marketing / legal | 2026-11-24 |
| 304 stainless composition | "304 (18/8) stainless typically contains about **18–20% chromium** and **8–10.5% nickel**" — qualify with lab report when OQ-2 file exists | Industry spec for AISI 304; batch verification pending lab report (OQ-2) | **Approved** (generic composition); batch claim **pending** lab | Product | 2026-11-24 |
| Knife wear trade-off | "Steel cutting surfaces are **harder on knife edges than wood**; edges may dull or roll faster. Use a push-cut, hone regularly, keep finest Japanese knives on wood" — **never** "knife-safe" | Plain-language material behaviour; hardness explained qualitatively per PRD v1.1 (no mixed HRC/HRB table without context); peer context: annealed 304 softer than knife steel, board still unyielding vs wood | **Approved** | Product / content | 2026-11-24 |
| Nickel allergy disclosure | "304 stainless **contains nickel**. If you have a nickel allergy, **consult your doctor** before use." Optional context: Kamerud et al. studied **hours of acidic cooking** in cookware, not brief unheated board contact | Kamerud, Hobbie & Anderson 2013, *J. Agric. Food Chem.* 61(39):9495–9501. DOI [10.1021/jf402513r](https://doi.org/10.1021/jf402513r) — **cookware/acidic cooking ≠ cutting board use**; do not cite for "zero leaching" on boards | **Approved** (disclosure only) | Legal | 2026-11-24 |
| No plastic in cutting surface | "No plastic in the **cutting surface**" (qualify feet/packaging separately if applicable) | **NEEDS EVIDENCE** — supplier photos, spec, OQ-1 | **Blocked** (OQ-1) | Product | — |
| Lab report / food-contact tested | "Composition verified by [Lab], report #[x], [date]" / "Food-contact tested to [standard]" | **NEEDS EVIDENCE** — PDF with lab name, number, date (OQ-2); until then use launch-without-lab mode: hide test sections, no "lab report" chips | **Blocked** (OQ-2) | Product / legal | — |
| Dishwasher-safe | State only if supplier/lab or care label confirms | Supplier care sheet / lab scope | **Pending** verification | Product | — |
| Non-porous / easy to clean | "Non-porous surface is easy to clean" (no "kills germs") | Material science of stainless; no antibacterial claim | **Approved** with qualification | Content | 2026-11-24 |
| 100-day money-back guarantee | Exact policy text from Shopify + ACL preservation statement | Published guarantee page + policy | **Pending** legal review | Legal | — |
| Delivery window | "Order today → est. delivery {range}" from business-day calculator + `market_delivery` | OQ-7 actual ranges; shipping page must match | **Pending** (OQ-7) | Operations | — |

---

## Banned claims (never use in theme, ads, email, or reviews we solicit)

- "Microplastic-free" (absolute, whole-product)
- "Detox," "protects hormones," cancer, endocrine, or any **health outcome**
- "Medical-grade," "FDA-approved," "100% toxin-free," "zero leaching," "hypoallergenic"
- "Knife-safe," "won't dull knives," "gentle on blades"
- "Antibacterial," "kills germs," unqualified "healthier" / "safer for your family"
- Fake certifications, stock "lab coat" authority, edited/suppressed reviews
- Statutory rights exclusion or implication that guarantee replaces ACL/other consumer rights
- Competitor disparagement without per-cell cited sources
- Absolute comparisons without qualification ("always," "never," "best," "#1") unless substantiated

---

## Sign-off

| Role | Name | Date | Notes |
|---|---|---|---|
| Compliance reviewer | — | — | Required for REQ-053 before launch |