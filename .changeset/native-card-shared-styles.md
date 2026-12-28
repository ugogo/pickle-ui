---
'@pickle-ui/react-native': minor
---

`Card` takes the styles both packages share from `@pickle-ui/core`.

- `Card.Action` sits 6px from the title and description, as on the web, instead of 16px. It lays several actions out in a row, not a column.
- `Card.Content` fills a card taller than its parts, so the footers of cards in one row line up.
- A shadow class on `Card`, such as `shadow-md`, draws at its full strength.
