---
'@pickle-ui/react-native': minor
---

The components that also exist on the web take the styles both packages share from `@pickle-ui/core`, and get closer to the web's look:

- The popups of `Menu`, `Popover` and `Autocomplete` have the web's stronger shadow.
- The content of `Dialog.Panel` sits 4px closer to the header and the footer.
- A pressed destructive `Menu.Item` is darker in dark mode.
- Rows of `Menu` and `Autocomplete` use the `popover-foreground` color, not `foreground`.
