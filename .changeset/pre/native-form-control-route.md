---
'@pickle-ui/react-native': patch
---

A `Form.Input`, `Form.Textarea` or `Form.Checkbox` with its own `name` is marked invalid from that name's errors, with or without a `Form.Field`. An input or radio group with its own `accessibilityLabel` or `aria-label` is no longer also named by the field's label. A `Form.Checkbox` without a label of its own is now also linked to the field's label with `aria-labelledby`. Pressing a field's label, or an addon of an `InputGroup`, focuses the first input in it, where it used to focus the last. The error thrown for a control without a name now reads like the web's.
