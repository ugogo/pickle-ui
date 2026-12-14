---
'@pickle-ui/react': minor
---

Add `Form.Fieldset`: several fields or controls under one `legend`, with an optional `description`, `disabled`, and the error of a `name`. A `Form.Field` now holds one value and one control, as in Base UI.

- Each `RadioGroup.Item` in a field gets an id of its own, so a `<label htmlFor>` can point to it.
- An `id` set on a field's control is kept, and the field's label follows it. Set it on `Form.Autocomplete`, not on its `Input`.
- A `RadioGroup` with an `aria-label` keeps that name inside a labelled field or a fieldset.

**Breaking:**

- `Form.GroupField` is gone, with the `FormGroupFieldProps` and `FormGroupFieldItemProps` types. Use `Form.Fieldset`, with `legend` instead of `label`, and drop the `Form.GroupField.Item` around each row. Target the `fieldset` slot instead of `group-field`. When it is disabled, a plain `Checkbox` or `Switch` in it needs its own `disabled`.
- A `Form.InputGroup` with several inputs goes in a `Form.Fieldset`, and each input needs an `aria-label`. In a `Form.Field`, the inputs would share one name and submit the wrong values.
- `Form.Input` in a `Form.InputGroup` becomes `Form.InputGroup.Input`: left as is, it draws a second frame. The group also has the other `InputGroup` parts, and its `Textarea` is bound.
- `Form.Field` no longer takes `controlId`. Set `id` on the control, or pass `htmlFor` to a `Form.Label` for a control not built on Base UI.
- `Form.Input` no longer takes `nativeInput`. Use `render` to change its element.
