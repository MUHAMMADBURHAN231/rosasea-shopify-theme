# CLAUDE.md
@AGENTS.md

## Claude Code specifics
- Skills in .claude/skills/ and .cursor/skills/: shopify-theme-dev (any theme work), section-builder (sections/blocks),
  perf-a11y-check (before marking a REQ done), compliant-copy (any customer-facing text),
  rosaea-ui-elements (Ant Design → Liquid UI patterns).
- Before editing, state the REQ ID and a 3–5 bullet plan. After editing, run checks and append to docs/PROGRESS.md.
- Ask before any remote-store command other than `shopify theme dev` and `shopify theme push --unpublished`.
- Keep context small: open only the files and PRD sections needed for the current task.
