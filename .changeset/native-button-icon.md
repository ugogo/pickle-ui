---
'@pickle-ui/react-native': minor
---

Add `Button.Icon`, `Menu.Icon` and `InputGroup.Icon`: `<Button.Icon icon={IconPlus} />` draws the icon in the color, size and opacity it has on the web, with no `useColorToken`. `Button` takes the styles both packages share from `@pickle-ui/core`.

- A `Button` icon next to a label sits 2px closer to the edge, as on the web.
- The loading spinner of an `outline-destructive` `Button` takes the label's color, like the other variants'.
- A loading `Button` hides its text and `Button.Icon`. Another child, such as a plain icon or a `Badge`, stays visible: use `Button.Icon`.
