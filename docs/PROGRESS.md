# Build progress log

Append newest entry at the **top**. Each REQ completion should cite AC evidence (command output, preview URL, screenshot note).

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
