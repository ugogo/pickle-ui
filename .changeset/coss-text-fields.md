---
'@pickle-ui/react': minor
---

Align the text fields with coss ui.

- **Breaking:** `Select.Trigger` fills its container, like `Input`, and a long value ends with an ellipsis. Add a width class (`w-fit`, `w-44`) for the old size.
- `Select` takes a type argument for its value (`<Select<Role>>`) and passes it to `onValueChange`, as does `Form.Select`. `Select.Content` takes `alignOffset`.
- `Select`'s scroll arrows show in the default position too: the list scrolls, not the popup.
- `InputGroup` takes its height from its control, so `size` on `InputGroup.Input` sizes the group. `InputGroup.Addon` with `align="block-start"` or `"block-end"` sits above or below the control.
- Add `InputGroup.Textarea`, and `unstyled` on `Textarea`, for a message box with buttons below the text.
- A press in a menu or popover opened from an `InputGroup.Addon` no longer moves the focus to the input.
- `ColorPicker.Input`'s channels are Base UI number fields: one can be emptied while typing, and a number past the channel's range becomes its limit. The hex field keeps the text being typed.
- `ColorPicker.Area` moves with the arrow keys, ten steps with Shift. `Area`, `HueSlider`, `AlphaSlider` and `FormatSelect` have English names that `aria-label` replaces.
- A file `Input` centers its text. Select's trigger and Autocomplete's clear button reach 44px on touch screens.
- `Slider` is a client module, so a Server Component can render it with an `aria-label`.
