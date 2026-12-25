---
'@pickle-ui/react-native': patch
---

Form fixes:

- `Form.Field`'s `error` marks its control as invalid, as on the web, and `error={false}` no longer hides React Hook Form's message.
- `Form.RadioGroup` marks its radios as invalid with its field.
- Form controls are disabled with a form that has `disabled: true`.
- Pressing a checkbox, radio or card marks its field as touched, so `onBlur` and `onTouched` rules run on the press.
- `form.reset()` clears `Form.RadioGroup` and `Form.RadioCards` in a form without default values.
- VoiceOver announces `Form.Error`.
- `onPress` on `Checkbox`, `CheckboxCards.Item`, `InputGroup.Addon`, `RadioCards.Item` and `RadioGroup.Item` runs with the part's own action instead of replacing it.
- `size` on `InputGroup.Input` sizes the group, and a divider separates two inputs in one group.
- `RadioGroup` and `RadioCards` take `value={null}` for no choice.
- A long `Checkbox` or `RadioGroup.Item` label wraps inside its row.
- A tap on the bottom of a labelled radio no longer picks the next one: its touch target stops halfway to the next row.
