---
'@pickle-ui/react': patch
---

`Checkbox` and `Switch` render their `label` around the control, like `RadioGroup.Item`. The gap between the control and the text now toggles too, and the label shows a pointer cursor. The label of a `RadioGroup.Item` is as wide as its content, so the empty space after its text no longer selects it. Pressing the label of a `Switch` also stretches its thumb. Links inside the label of a `RadioGroup.Item` or a `Switch` no longer get extra space around them. A `Form.Label` around a disabled toggle no longer fades that toggle twice, and one placed right after a disabled toggle without a `label` no longer fades.

**Breaking:**

- `Checkbox.Label`, `Switch.Label`, `RadioGroup.Item.Label` and their `Form` versions are gone, with the `CheckboxLabelProps` and `SwitchLabelProps` types. Use the `label` prop, which takes any content.
- `classNames.field` and the `checkbox-field` and `switch-field` slots are gone. `classNames.label` and the `checkbox-label` and `switch-label` slots now style the whole row.
- `Checkbox` renders a `span` with `role="checkbox"` instead of a `<button>`, like `Switch` and `RadioGroup.Item`. Target `data-disabled` or `aria-disabled` instead of `:disabled`.
