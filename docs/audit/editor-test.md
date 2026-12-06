# Theme editor test (manual, per section)

**Status: NOT RUN.** This needs someone signed in to Shopify admin. Claude cannot sign in, so every row below is still open.
Run it on the dev theme (`shopify theme dev` editor link, or Online Store > Themes > the development theme > Customize).
Never run it on the live theme.

## How to test each section

For each row, in the theme editor:

1. **Add**: Add section > find it by name > it appears and renders (or stays hidden if it has no content, see "Empty state").
2. **Edit**: change one text setting and the colour scheme. The preview updates and nothing hardcoded remains.
3. **Blocks** (if any): add a block, reorder it by dragging, remove it.
4. **Reorder**: drag the section up and down.
5. **Remove**: delete the section. The page still renders.
6. **Empty state**: clear its content. It hides and shows no placeholder or bracket text.
7. **Undo**: press Ctrl+Z (or don't save) so nothing is left changed.

Mark ✅ / ❌ and add a note for any failure.

## Sections

| Section (editor name) | Where it is used | Blocks | Add | Edit | Blocks | Reorder | Remove | Empty hides | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Announcement bar | header group | message | | | | | | | |
| Header | header group | — | | | | | | | |
| Footer | footer group | columns/links | | | | | | | |
| Hero split | home | theme blocks | | | | | | | |
| Trust bar | home, product | items | | | | | | | |
| Transparency split | home | — | | | | | | | |
| Featured product | home | — | | | | | | | |
| Compare table | home, product ×2 | rows, sources | | | | | | | Also flip "Rosaea column position" first/last |
| Text reveal | home | — | | | | | | | |
| Value grid | home | items | | | | | | | |
| FAQ band | home, product | questions | | | | | | | |
| Product (main-product) | product | header, rating, benefits, offer, buy buttons, shipping & returns, assurance, jump links, accordion, text | | | | | — | — | Reorder buy-box blocks; add a "Shipping & returns" and a "Review rating" block |
| Sticky add to cart | product | — | | | | | | | |
| Scrolling text | product | phrases (max 12) | | | | | | | Change speed, direction, separator; pause button works |
| Why card | product | — | | | | | | | |
| Stats aura | product | stats | | | | | | | |
| Feature bento | product | tiles | | | | | | | |
| Feature band | product | features | | | | | | | |
| What's included | product | items | | | | | | | |
| Checklist split | product | items | | | | | | | |
| Image accordion (Trade-offs) | product | panels | | | | | | | |
| Reviews slider | product | reviews (max 50) | | | | | | | Hidden until a review has text and a name. Use real reviews only. |
| Feature overlay | not placed | — | | | | | | | Add from the section picker |
| Image accordion | product | panels | | | | | | | |
| Main collection | collection | — | | | | | — | | Turn on filtering; set products per page |
| Main blog | blog | — | | | | | — | | Empty blog shows "No articles yet." |
| Main cart / search / page / 404 / article / list collections | their templates | — | | | | | — | | Settings only, no blocks |

## Theme settings

| Group | Check | Result |
|---|---|---|
| Colors | Change one colour scheme; every section using it updates | |
| Reviews | Set source, score, count, profile link: rating appears above the product title and in the slider heading. Clear the score: both hide. Try "Plain" star style and a different star colour | |

## Known limits

- `styleguide` and `cart-drawer` have no presets on purpose (internal page; drawer is part of the layout), so they don't appear in Add section.
- Settings saved in the editor on the dev theme only reach git if `shopify theme dev --theme-editor-sync` is used, or after `shopify theme pull --development`.
