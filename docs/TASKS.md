# Rosaea build tasks

Generated from PRD **§B14** (Phases **0–5**). One checkbox per REQ. Log evidence in `PROGRESS.md`. Definition of Done: root PRD §B14 footer.

**Legend:** `[x]` done · `[ ]` not started · `[~]` in progress

---

## Phase 0: Setup & audit

> **Status:** Phase 0 **in progress** — REQ-001 local complete; store preview pending correct shop.

- [x] **REQ-001 (P0)** Repo + tooling — `.gitignore`, `.env.example`, `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, skills; no `.env` in git *(theme dev/push pending Rosaea store auth)*
- [ ] **REQ-002 (P0)** Baseline — `docs/BASELINE.md` with last-30-day CVR, ATC, AOV, bounce, mobile PSI (Home/PDP)
- [ ] **REQ-003 (P0)** Content audit — zero hits for `homesolve`, `[7-14]`, `[support email]`, `lorem` in theme **and** admin exports (pages, policies, products); duplicate product links redirected
- [ ] **REQ-004 (P0)** Product verification (OQ-1) — face/underside photos; supplier spec; lab PDF or hide proof + remove lab claims

---

## Phase 1: Foundation

> **Status:** Phase 1 **drafted locally** — tokens + header/footer announcements; metaobjects docs only (admin create pending).

- [~] **REQ-010 (P0)** Horizon unpublished, **§B7** tokens — CSS variables; contrast ≥4.5:1 (`--color-action` **#BE513A**) *(local done; unpublished push pending)*
- [ ] **REQ-011 (P0)** **§B11** metafield/metaobject definitions — sample dev data; sections hide when empty *(definitions in docs/METAOBJECTS.md; admin create pending)*
- [~] **REQ-012 (P0)** Header/footer/announcement/nav **§B8** — announcement bars set; socials/email still need real metafields

---

## Phase 2: Core conversion pages

- [~] **REQ-020 (P0)** PDP **§B9.2** — `product.safeprep.json` drafted with sticky ATC, anchor nav, materials/comparison/knife/nickel/FAQ/guarantee *(preview + AC evidence pending)*
- [ ] **REQ-021 (P0)** Bundles — correct SKUs/discount; savings in market currency
- [~] **REQ-022 (P0)** Delivery estimator — section + business-day JS; hides without metafield/settings
- [~] **REQ-023 (P0)** Cart drawer **§B9.11** — free-shipping bar added; Care Kit upsell + aria-live polish pending
- [~] **REQ-024 (P0)** Homepage **§B9.1** — `index.json` drafted; launch-without-lab CTAs; reviews omitted
---

## Phase 3: Supporting pages

- [ ] **REQ-030 (P1)** Collection pages **§B9.3**
- [ ] **REQ-031 (P1)** Microplastics 101 hub + 3 articles **§B9.4**
- [ ] **REQ-032 (P1)** Our Standard **§B9.5** — "Testing in progress" when no report
- [ ] **REQ-033 (P1)** About **§B9.6**
- [ ] **REQ-034 (P0)** FAQ **§B9.7**
- [ ] **REQ-035 (P0)** Shipping, Returns & Guarantee **§B9.8**
- [ ] **REQ-036 (P1)** Contact **§B9.9**
- [ ] **REQ-037 (P1)** Track order **§B9.10**
- [ ] **REQ-038 (P1)** 404 **§B9.12**
- [ ] **REQ-039 (P0)** Legal policies — no placeholders; synced with `policy_snippet` where applicable

*Phase 3 AC (all):* section order matches spec; no placeholders; claims in `CLAIMS_REGISTER.md`; page and policy text consistent.

---

## Phase 4: Apps, tracking, SEO

- [ ] **REQ-040 (P0)** Approved apps logged in `docs/APPS.md` (≤7)
- [ ] **REQ-041 (P0)** Markets AU/US — currency, rounding, hreflang
- [ ] **REQ-042 (P0)** Consent + native pixels — no marketing events when consent denied
- [ ] **REQ-043 (P1)** Schema — Rich Results: Product, FAQPage, Organization
- [ ] **REQ-044 (P1)** Klaviyo flows — welcome, lead magnet, abandon, post-purchase
- [ ] **REQ-045 (P1)** Redirects + sitemap submitted

---

## Phase 5: QA & launch

- [ ] **REQ-050 (P0)** Performance — Lighthouse mobile ≥85 Home/PDP/Collection; LCP ≤2.5 s; CLS ≤0.1
- [ ] **REQ-051 (P0)** Accessibility — axe 0 critical/serious; keyboard drawer/PDP; SR spot check
- [ ] **REQ-052 (P0)** Cross-device — 360/390/768/1024/1440; AU + US test orders
- [ ] **REQ-053 (P0)** Compliance — human sign-off on `CLAIMS_REGISTER.md`
- [ ] **REQ-054 (P0)** Launch — **owner** publishes; previous theme kept for rollback; 72h monitoring

---

*Phase 6 (post-launch CRO, P2) is out of scope for this checklist — see root PRD §B14.*