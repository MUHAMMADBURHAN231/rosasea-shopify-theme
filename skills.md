# Rosaea design and build skills

This file is the project’s installed, stack-aware skill pack. Use it whenever planning, designing, building, or reviewing a storefront page. The linked directories are discovery and reference sources; this file keeps the reusable workflow in one place for Rosaea.

## Planning sequence — follow in order for every UI task

Record one short decision from each relevant step in the plan. Do not skip ahead to code.

1. **AgenticSkills design directory — discover a fitting skill.** Check the [Design category](https://agenticskills.io/category/design) for the task type (e.g. visual direction, design systems, Figma handoff, or UI review). Treat the directory as an index, not as a single design system. Select only the relevant skill and verify its upstream source before applying it.
2. **UiChemy Design Skills — inspect the specific pattern.** Check [UiChemy’s design skills directory](https://uichemy.com/design-skills/) for the matching workflow. For Rosaea, the useful patterns are frontend direction, design-taste review, web-interface QA, and shadcn component composition. Use the page’s linked source repo when a concrete instruction is needed.
3. **Figma Community AI skills — inspect the relevant workflow.** Check [Figma Community AI Skills](https://www.figma.com/community/ai-skills) for a skill that matches the requested design-system, critique, asset-handoff, or UI-polish task. Figma skills are reusable workflows; they are not automatically the Rosaea visual reference. If the Community listing is unavailable, use [Figma’s official guide](https://help.figma.com/hc/en-us/articles/42287852075543-Find-and-use-skills-from-the-Figma-Community) and say which part could not be inspected.
4. **Caraway — read the specific reference page/section.** Use [Caraway](https://www.carawayhome.com/) for visual and commerce patterns only: generous product photography, clear offer/benefit hierarchy, editorial split panels, category/product rails when data supports them, and a transparency story. Do not copy Caraway claims, promotion details, assets, or brand identity.
5. **Rosaea source of truth — resolve conflicts.** Read `DESIGN.md`, the relevant section of `docs/PRD.md`, `docs/CLAIMS_REGISTER.md`, and the matching local skill under `.agents/skills/`. Rosaea’s written design tokens, Shopify constraints, and approved claims take precedence over external references.
6. **Frontend direction — plan the screen before coding.** State the page’s job, audience, primary action, visual direction, image plan, and section order. Choose one strong composition and a restrained type/color system. Use real product or licensed project photos; do not invent reviews, badges, discounts, certifications, or evidence.
7. **Component composition — borrow structure, not framework.** Use shadcn/ui as a pattern library for clear component responsibilities, variants, states, forms, and accessible interaction. This Shopify theme uses Liquid, CSS custom properties, and deferred vanilla JS: do not add React, Tailwind, Radix, or shadcn dependencies to the theme.
8. **Web interface review — inspect the finished draft.** Review semantics, keyboard and focus behavior, labels, contrast, image alt text, reduced motion, breakpoints, loading behavior, console output, and empty-data states. Record what was actually checked; do not mark a REQ complete without its acceptance evidence.

## Skill map

| Skill/pattern | Use it for | Rosaea application |
|---|---|---|
| [Frontend design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) | Distinct art direction and deliberate page composition | Ground the direction in Rosaea’s product, current assets, and `DESIGN.md`; avoid generic storefront sections. |
| [Design taste / redesign](https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md) | Auditing an existing interface and prioritizing visual fixes | Audit the current page first, then make a screenshot-led pass; adopt only rules compatible with the Shopify stack and Rosaea design spec. |
| [Web design guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) | Semantic, responsive, accessible web UI review | Use as an extra interface checklist alongside `.agents/skills/perf-a11y-check/SKILL.md`. |
| [shadcn/ui skill](https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md) | Component APIs, composition, variants, and states | Reference patterns only. Implement them with Liquid/CSS/vanilla JS and existing theme components. |
| Figma Community skills | Repeatable Figma design-system, critique, and handoff workflows | Read the specific skill for Figma work. For code-only tasks, apply its relevant workflow idea without assuming Figma access. |
| Caraway storefront | Ecommerce rhythm and photography/layout reference | Borrow the observed hierarchy and image-led storytelling; keep Rosaea’s own colors, product, copy, and proof requirements. |
| Shopify theme development | Safe theme workflow | `.agents/skills/shopify-theme-dev/SKILL.md` |
| Section/block construction | Liquid sections, JSON templates, empty-safe data | `.agents/skills/section-builder/SKILL.md` |
| Rosaea UI elements | Existing tokens and native component patterns | `.agents/skills/rosaea-ui-elements/SKILL.md` |
| Compliant copy | Evidence-led customer-facing copy | `.agents/skills/compliant-copy/SKILL.md` and `docs/CLAIMS_REGISTER.md` |
| Performance and accessibility | REQ completion gate | `.agents/skills/perf-a11y-check/SKILL.md` |

## Use boundaries

- The three skills directories are catalogues of independently authored skills. Do not install every listing wholesale. Select and review the upstream skill needed for the current task.
- This project file intentionally captures the useful workflow, not executable hooks or scripts from external skill packages.
- External pages are pattern references. The Rosaea PRD, claims register, AGENTS.md, and DESIGN.md remain binding for this storefront.
- Keep work in the existing Shopify OS 2.0 stack. Any proposed framework change needs a separate architecture decision.
