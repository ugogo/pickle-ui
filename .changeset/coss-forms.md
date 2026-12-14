---
'@pickle-ui/react': minor
---

Align the form components with coss ui.

- Add `CheckboxGroup` and `Form.CheckboxGroup`: checkboxes that share one array value, with an optional select-all `Checkbox parent` and `allValues`.
- `Switch` takes no `label` when `aria-label` names it, as in a table row. Its thumb moves the right way in right-to-left layouts.
- **Breaking:** `Form.Field` shows its description and its error together, the error last. The error used to replace the description.
- **Breaking:** `Textarea` renders through Base UI's `Field.Control`: in a field, it is described by the field's messages and disabled with it.
- `Form.Input` in a `Form.GroupField.Item` keeps its own `name`: its text was filed under the group's name.
- `Form.Field` marks its control invalid from the `error` prop, and the radios of a `Form.RadioGroup` from the field's error.
- A labelled `Checkbox` or `Switch` in a labelled `Form.Field` is named by its own label.
- Each `RadioGroup.Item` in a field gets an id of its own, so a `<label htmlFor>` can point to it.
- An `id` set on a field's control wins over the generated one, and the label follows it.
- `useForm({ disabled: true })` disables `Form.Checkbox`, `Form.Switch`, `Form.RadioGroup`, `Form.Select` and `Form.Autocomplete`, and a disabled `Form.GroupField` disables the fields nested in it.
