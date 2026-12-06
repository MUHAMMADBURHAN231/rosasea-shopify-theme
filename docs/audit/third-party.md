# Third-party scripts and external resources

Checked 2026-12-06 on `refactor/editable-theme` by searching every file in layout/, sections/, snippets/, blocks/ and
assets/*.js for `<script src="http…">`, `<link href="http…">` and absolute URLs.

## Loaded by theme code

| Resource | Where | Why | Integrity |
|---|---|---|---|
| `https://cdn.shopify.com` (preconnect only, no script) | layout/theme.liquid | Speeds up Shopify-hosted images, fonts and assets | n/a: connection hint, nothing executes |

The theme loads **no third-party JavaScript or CSS**. All theme scripts are local assets
(`{{ 'x.js' | asset_url }}`, deferred, loaded only by the section or snippet that uses them).

## Injected by Shopify (not in theme code)

`{{ content_for_header }}` in layout/theme.liquid lets Shopify inject its own scripts: storefront analytics, web pixels
(Customer Events), Shop Pay / accelerated checkout buttons, and any **app embeds** the merchant turns on. These are
controlled in Shopify admin (Online Store > Themes > Customize > App embeds, and Settings > Customer events), not in
this repo. Per AGENTS.md, tracking goes through Customer Events or native apps, never theme.liquid.

## Outbound links (no scripts)

| Link | Where it is set | Notes |
|---|---|---|
| parcelsapp.com tracking | Navigation menu in Shopify admin | Plain link, same tab |
| Review profile (e.g. Trustpilot) | Theme settings > Reviews, review blocks | Opens in a new tab with `rel="noopener noreferrer"`. Links only: no Trustpilot widget script |
| Yadav et al. 2023 DOI | Comparison table source blocks | Plain link |

## Rule for adding one

If a third-party script ever becomes necessary: add it as an app embed where possible. Otherwise pin the exact version,
add `integrity` and `crossorigin="anonymous"`, load it `defer` from the section that needs it, and add a row above.
