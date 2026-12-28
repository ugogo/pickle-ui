---
'@pickle-ui/react-native': minor
---

Add `Button.Icon`, `Menu.Icon` and `InputGroup.Icon`: `<Button.Icon icon={IconPlus} />` draws the icon in the color, size and opacity it has on the web, with no `useColorToken`. `Button` takes the styles both packages share from `@pickle-ui/core`.

- A `Button` keeps the same padding on both sides, with or without an icon. An icon next to a label sits 2px further from the edge.
- A solid `Button` no longer has a 1px highlight at the top.
- A pressed `link` `Button` fades instead of underlining its label.
- The loading spinner of an `outline-destructive` `Button` takes the label's color, like the other variants'.
- A loading `Button` hides its text and `Button.Icon`. Another child, such as a plain icon or a `Badge`, stays visible: use `Button.Icon`.
