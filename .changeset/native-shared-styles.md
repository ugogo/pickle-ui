---
'@pickle-ui/react-native': patch
---

`Button` and `Badge` take the styles they share with `@pickle-ui/react` from `@pickle-ui/core`.

- A `Button` icon next to a label sits 2px closer to the edge, as on the web.
- The loading spinner of an `outline-destructive` `Button` takes the label's color, like the other variants'.
- A loading `Button` hides its text and `Button.Icon`. Another child, such as a plain icon or a `Badge`, stays visible, as on the web.
- `Badge` numbers all have the same width, as on the web.
