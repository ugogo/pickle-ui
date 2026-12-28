---
'@pickle-ui/react-native': minor
---

The components that also exist on the web take the styles both packages share from `@pickle-ui/core`, and get closer to the web's look:

- The popups of `Menu`, `Popover` and `Autocomplete` have the web's stronger shadow.
- The content of `Dialog.Panel` sits 4px closer to the header and the footer.
- A pressed destructive `Menu.Item` is darker in dark mode.
- Rows of `Menu` and `Autocomplete`, and the titles of `Dialog`, `AlertDialog`, `BottomSheet` and `Popover`, use the `popover-foreground` color, not `foreground`.
- Beside an inline addon, the text of an `InputGroup.Input` starts 2px closer to it in `sm` and 2px further in `lg`.
- **Breaking:** every inner part is styled through `classNames`. `labelClassName` on `Button`, `Badge`, `Tabs.Tab` and `Tabs.Count` becomes `classNames={{ label }}`.
- `Checkbox` takes its corners from the radius scale, so they follow an app's `--radius`. They stay 4px by default.
- **Breaking:** `rounded-xs` joins the radius scale, at `--radius` minus 6px: 4px by default, where Tailwind's was 2px.
- Every disabled part fades to the same `--opacity-disabled`, 64%, which an app can change. Rows of `Menu` and `Autocomplete` faded to 50%.
- The text of a `lg` `Textarea` starts 2px further from the edge, level with an `Input`.
- **Breaking:** `Dialog.Title`, `AlertDialog.Title` and `Popover.Title` no longer take `tone`, as on the web. Pass a text color in `className`.
- The lines of `Popover.Description` are 1px shorter, as on the web.
- An indeterminate `Checkbox` keeps the shadow of an unchecked one.
- The error border of a `RadioGroup.Item` is softer in dark mode.
- In a browser, every disabled `Menu` row fades. Only some did.
