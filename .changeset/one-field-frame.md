---
'@pickle-ui/react': patch
---

**Breaking:** `Input` and `Textarea` render one element, without a wrapper. `data-slot="input-control"` and `data-slot="textarea-control"` are gone: `className` and `data-size` now sit on the `input` (`data-slot="input"`) and the `textarea` (`data-slot="textarea"`). A `className` on `InputGroup.Input`, or on a `Form.Input` in a group, now styles its input. `classNames.input` and `classNames.textarea` are deprecated for `className`.

`Input`, `Textarea`, `InputGroup`, `Select.Trigger` and `Combobox.Chips` draw the same frame:

- `Select.Trigger` takes the softer 3px focus ring with a ring-colored border, the softer invalid border, the 64% disabled opacity, the dark fill and the shadow of the other fields.
- The inner highlight sits inside the border instead of on it, and `Combobox.Chips` gains it. The highlight and the shadow stay when a field is focused, invalid or disabled.
- A focused chip in `Combobox.Chips` shows its own ring, instead of the ring of the whole box.
- The text of `Combobox.Input` stops before the clear and trigger buttons.
- An autofilled `Input` has a transparent fill instead of a tint, and its text is readable in dark mode.
- An `InputGroup` with `aria-invalid="false"` on an input no longer looks invalid.
- Icons in `InputGroup.Addon` and `InputGroup.Text` are 16px whatever the group holds.
- `Input`, `InputGroup` and `Combobox.Chips` are no longer `position: relative`. In a flex row that mixes `Input` and `InputGroup`, widths can shift by a few pixels.
