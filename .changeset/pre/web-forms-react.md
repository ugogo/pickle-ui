---
'@pickle-ui/react': minor
---

Form controls keep the props you pass them, and show every error.

- `Form.Input`, `Form.Textarea` and their `Form.InputGroup` versions run your `onChange` and `onBlur`, and fill your `ref`.
- `Form.Checkbox`, `Form.Switch`, `Form.RadioGroup`, `Form.RadioCards`, `Form.Select` and `Form.Autocomplete` fill your `inputRef`.
- `disabled` works on `Form.Select.Trigger` and `Form.Autocomplete.Input`.
- `Form.Select`, `Form.RadioGroup` and `Form.RadioCards` show a value set after they render in a form without default values.
- `Form.Fieldset` shows the error of an array whose rows are registered.
- An `error` of `false` or `''` no longer hides the form's own message.
- The items of a `Form` group outside a `Form.Field` turn invalid with it.
- `CheckboxCards.Indicator` draws a minus on an indeterminate card. Its type no longer accepts `children`, which it ignored.
- `CheckboxCards` and `RadioCards` parts work from React Server Components.
