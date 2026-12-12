---
'@pickle-ui/react-native': patch
---

A `Form.Input` or `Form.Checkbox` with its own `name` is marked invalid from that name's errors, not only from its `Form.Field`'s. A field's label focuses the first input in it when several share the field, and an input or radio group with its own `accessibilityLabel` is no longer also named by the field's label.
