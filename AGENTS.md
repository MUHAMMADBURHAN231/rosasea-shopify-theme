# AGENTS.md — Rosaea Shopify Theme

## Read first
1. For UI planning/build/review, read `skills.md` and work through its planning sequence one item at a time.
2. docs/PRD.md (full, once) → docs/TASKS.md → docs/PROGRESS.md (last entry).
3. One REQ at a time, in phase order. Stop at phase checkpoints for human approval.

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
