# Design reference — Ant Design → Rosaea Horizon

Ant Design is **visual and interaction reference only**. The storefront is **Liquid + CSS variables + deferred vanilla JS** — no React, no `antd` in the theme.

**Local clone:** `reference/ant-design/` (gitignored sparse checkout for docs/tokens). Do not commit or ship Ant Design to Shopify.

**Binding rules:** `.cursor/rules/200-design-system.mdc` + PRD **§B7** + `docs/PRD.md` v1.1 changelog.

---

## Rosaea design tokens (source of truth)

| Token | Value | Use |
|---|---|---|
| `--color-ink` | `#1F2A2E` | Primary text |
| `--color-paper` | `#FAF8F4` | Page background |
| `--color-stone` | `#E9E4DB` | Bands, cards |
| `--color-steel` | `#8C979C` | Borders, icons |
| `--color-sage` | `#4F6B58` | Brand, trust badges |
| `--color-action` | **`#BE513A`** | Primary buttons, ATC — **≥4.5:1** with white text (v1.1; was `#C8553D`) |
| `--color-alert` | `#B3261E` | Errors |
| `--color-success` | `#2E7D4F` | Stock / in-cart |

**Typography:** Display — Fraunces or Newsreader; body/UI — Inter. Scale 12–49 px modular (1.25); body 16px min, line-height 1.5.  
**Spacing:** 4px base — 4, 8, 12, 16, 24, 32, 48, 64, 96. Section padding 48 mobile / 96 desktop. Max width 1200px.  
**Radius:** 8px cards; 999px pills. **Shadows:** max 2 levels, subtle.

Implement tokens in Horizon `settings_schema` / theme CSS — single source of truth; no raw hex in section CSS except token definitions.

---

## Ant Design → Rosaea mapping

| Ant Design concept | Ant seed / token | Rosaea implementation |
|---|---|---|
| Primary brand | `colorPrimary` | `--color-action` **#BE513A** |
| Success | `colorSuccess` | `--color-success` |
| Error | `colorError` | `--color-alert` |
| Text | `colorText` | `--color-ink` |
| Container bg | `colorBgContainer` | `--color-paper` |
| Border | `colorBorder` | `--color-steel` |
| Secondary fill | `colorFillSecondary` | `--color-stone` |
| Trust / info accent | — | `--color-sage` |

---

## Motion (from Ant Design, constrained)

| Ant token | CSS variable | Value |
|---|---|---|
| `motionEaseOutCirc` | `--ease-out` | `cubic-bezier(0.215, 0.61, 0.355, 1)` |
| `motionEaseInOutCirc` | `--ease-in-out` | `cubic-bezier(0.645, 0.045, 0.355, 1)` |
| `motionDurationMid` | `--duration-md` | `200ms` (micro: 150ms; page: 300–400ms) |

**Use motion for:** accordion open/close, drawer, sticky ATC appear, toast — state change only.

**Banned** (design-system rule — do not copy from Ant marketing demos):

- Scroll-triggered reveal on every section
- Parallax, auto-playing carousels/sliders, floating/pulsing CTAs
- 3D card tilt, particle backgrounds, decorative-only animation
- Anything &gt;500ms without approval

**Always:** `@media (prefers-reduced-motion: reduce)` — collapse to opacity or `none`.

---

## Component pattern → Liquid blocks

| Ant Design | Rosaea block / section | Data / notes |
|---|---|---|
| Segmented | Horizon variant picker (restyled) | Size selector |
| Radio.Button / cards | `bundle-picker` block | Board / Board+Care / 2 Boards |
| Descriptions | `material-facts` | `rosaea.material_facts` metaobject |
| Table | `comparison-table` | `comparison_row` list; sticky first column; mobile scroll |
| Collapse | `<details>` or `aria-expanded` accordions | PDP: facts, reports, knife, nickel, use & care |
| Anchor | `pdp-anchor-nav` | In-page jump links |
| Affix | `sticky-atc` + `sticky-atc.js` | `IntersectionObserver` |
| Steps | `steps` block | Guarantee, use & care |
| Alert | `notice` (info) | Nickel disclosure |
| Tag / Badge | `proof-chip` | Lab report ↓, Save $10 — hide lab chip if no report |
| Statistic | `stat-cite` | Yadav estimate + citation |
| Progress | Free-shipping bar | Cart drawer |
| message | Toast | Cart API errors + retry |
| Empty / Result | Empty cart, 404 | Designed copy, not theme default |

Skill reference: `.cursor/skills/rosaea-ui-elements/SKILL.md`.

---

## Imagery & icons

Real kitchens, natural light, visible knife marks on steel. Lucide/Phosphor-style **1.5px** SVG inlined: shield-check, flask, truck, refresh-ccw, droplet, knife, leaf-off, mail.

---

## Contrast self-check

Before marking UI REQ done: action buttons white on **#BE513A** ≥4.5:1; body text on `--color-paper` ≥7:1 where specified in design-system rule.