---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

A disabled `Checkbox`, `Switch` or `RadioGroup.Item` fades to 64% with its label, like a disabled `Input`. On the web the `Checkbox` and `Switch` labels never changed; the radio faded to 50% and its label turned to the muted text color. `RadioGroup.Item.Label` loses its `disabled` prop on the web: it follows the radio inside it.
