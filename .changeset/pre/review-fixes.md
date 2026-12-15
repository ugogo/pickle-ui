---
'@pickle-ui/react': patch
---

Fix forms that validate on blur: `Form.Select`, `Form.Checkbox`, `Form.Switch` and `Form.RadioGroup` now tell React Hook Form when the user leaves them. A `Form.Select` with its own `name` and no `Form.Field` shows its error. Pressing a `Checkbox`, `Switch` or `RadioGroup.Item` in an `InputGroup.Addon` no longer moves the focus to the text input. Tailwind CSS 4.3 is now the minimum version.
