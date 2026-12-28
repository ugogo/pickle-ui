---
'@pickle-ui/react-native': minor
---

The components that also exist on the web take the styles both packages share from `@pickle-ui/core`, and get closer to the web's look:

- The popups of `Menu`, `Popover` and `Autocomplete` have the web's stronger shadow.
- The content of `Dialog.Panel` sits 4px closer to the header and the footer.
- A pressed destructive `Menu.Item` is darker in dark mode.
- Rows of `Menu` and `Autocomplete`, and the titles of `Dialog`, `AlertDialog`, `BottomSheet` and `Popover`, use the `popover-foreground` color, not `foreground`.
- Beside an inline addon, the text of an `InputGroup.Input` starts 2px closer to it in `sm` and 2px further in `lg`.
- **Breaking:** the parts of `InputGroup` show in the order they are written, whatever their `align`. Move a leading `InputGroup.Addon` before the input.
- **Breaking:** `InputGroup` draws no line between two inputs. Add `border-s` to the second.
- **Breaking:** `InputGroup.Button` takes `align` `inline-start` or `inline-end` only. Put a button above or below the input in an `InputGroup.Addon`.
- The corners of `InputGroup.Button` follow the frame's, as on the web.
- **Breaking:** `Dialog.Title`, `AlertDialog.Title` and `Popover.Title` no longer take `tone`, as on the web. Pass a text color in `className`.
- The lines of `Popover.Description` are 1px shorter, as on the web.
- An indeterminate `Checkbox` keeps the shadow of an unchecked one.
- The error border of a `RadioGroup.Item` is softer in dark mode.
- In a browser, every disabled `Menu` row fades. Only some did.
