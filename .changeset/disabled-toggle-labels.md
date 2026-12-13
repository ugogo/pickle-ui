---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

Every form label has one look. A disabled `Checkbox`, `Switch` or `RadioGroup.Item` fades to 64% with its label, like a disabled `Input`; on the web `Form.Label` and `Select.Label` fade to 64% instead of 50%. Toggle labels keep the normal line height, so one that wraps no longer has its lines touching and their rows are slightly taller.

On the web, `RadioGroup.Item.Label` loses its `disabled` prop: it follows the radio inside it.
