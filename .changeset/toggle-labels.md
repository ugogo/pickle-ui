---
'@pickle-ui/react': patch
---

`Checkbox` and `Switch` render their `label` around the control, like `RadioGroup.Item`. The whole row toggles, the gap and the space after the text included, with a pointer cursor. Pressing the label of a `Switch` also stretches its thumb. Links inside the label of a `RadioGroup.Item` or a `Switch` no longer get extra space around them. A `Form.Label` around a disabled toggle no longer fades that toggle twice, and one placed right after a disabled toggle without a `label` no longer fades.

**Breaking:**

- `Checkbox.Label`, `Switch.Label`, `Form.Checkbox.Label` and `Form.Switch.Label` are gone, with the `CheckboxLabelProps` and `SwitchLabelProps` types. Use the `label` prop, which takes any content.
- `classNames.field` and the `checkbox-field` and `switch-field` slots are gone. `classNames.label` and the `checkbox-label` and `switch-label` slots now style the whole row.
