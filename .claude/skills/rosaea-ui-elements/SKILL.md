---
name: rosaea-ui-elements
description: Use when building Rosaea UI elements. Maps Ant Design component patterns to Horizon Liquid theme blocks, CSS tokens, and vanilla web components. No React/antd in the theme.
---
# Rosaea UI elements (Ant Design → Liquid)

Ant Design is **visual reference only**. Do not import `antd` or React. Borrow token structure, motion curves, spacing rhythm and interaction patterns; implement as Liquid blocks + CSS custom properties + deferred native JS.

## Token mapping
| Ant Design seed | Rosaea CSS variable | Value |
|---|---|---|
| colorPrimary | --color-action | #BE513A (meets WCAG AA ≥4.5:1 on white; replaces #C8553D) |
| colorSuccess | --color-success | #2E7D4F |
| colorError | --color-alert | #B3261E |
| colorText | --color-ink | #1F2A2E |
| colorBgContainer | --color-paper | #FAF8F4 |
| colorBorder | --color-steel | #8C979C |
| colorFillSecondary | --color-stone | #E9E4DB |
| brand/trust | --color-sage | #4F6B58 |
| motionEaseOutCirc | --ease-out | cubic-bezier(0.215, 0.61, 0.355, 1) |
| motionEaseInOutCirc | --ease-in-out | cubic-bezier(0.645, 0.045, 0.355, 1) |
| motionDurationMid | --duration-md | 200ms (also 150 / 300) |

Radius: cards 8px, pills 999px. Spacing: 4px base (4–96). Shadows: max 2 levels, opacity <10%.

## Pattern → block map
| Ant Design | Rosaea file | Notes |
|---|---|---|
| Segmented | restyle Horizon variant picker | size selector |
| Radio.Button / cards | blocks/bundle-picker.liquid | Board / Board+Care / 2 Boards |
| Descriptions | blocks/material-facts.liquid | metaobject-driven; hide if empty |
| Table | blocks/comparison-table.liquid | sticky first col; horizontal scroll mobile |
| Collapse | details/summary or aria-expanded | FAQ, knife, nickel |
| Anchor | blocks/pdp-anchor-nav.liquid | in-page PDP nav |
| Affix | blocks/sticky-atc.liquid + assets/sticky-atc.js | IntersectionObserver |
| Steps | blocks/steps.liquid | guarantee / use & care |
| Alert | blocks/notice.liquid | nickel disclosure (info) |
| Tag / Badge | blocks/proof-chip.liquid | Lab report ↓, Save $10 |
| Statistic | blocks/stat-cite.liquid | Yadav estimate + citation |
| Progress | cart free-shipping bar | |
| message / toast | cart error + retry | |
| Result / Empty | empty cart, 404 | designed, not default |

## Rules
- Load JS deferred only when the block is present.
- Respect prefers-reduced-motion (collapse to opacity/none).
- Banned motion: scroll-reveals on every section, parallax, auto-playing carousels.
- Empty metafield/metaobject → do not render the block.
- Customer-facing copy must pass compliant-copy.
