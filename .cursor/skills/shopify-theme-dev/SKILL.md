---
name: shopify-theme-dev
description: Use for any Shopify theme work on Rosaea - dev server, pushing to unpublished themes, theme check, git branching, safe store interaction.
---
# Shopify theme development (safe workflow)
1. `git checkout -b feat/REQ-xxx-short-name` from main.
2. `shopify theme dev --store $SHOPIFY_FLAG_STORE` (development theme; deleted after 7 days idle).
3. Edit; hot-reload preview in Chrome; check 375px and 1440px.
4. `shopify theme check --fail-level error`; fix all errors (`-a` only for safe autocorrections; review the diff).
5. Small commits: `feat(pdp): add material-facts section (REQ-020)`.
6. `shopify theme push --unpublished` (or `--theme "$STAGING_THEME_NAME"`), then `shopify theme share`.
7. Log to docs/PROGRESS.md: REQ, files, AC evidence, preview URL, next step.
Never: --allow-live, --publish, theme delete, live-theme code editor, committing .env.
If the CLI asks for a theme, choose a development/unpublished one. If unsure, stop and ask.
