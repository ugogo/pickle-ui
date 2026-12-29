---
'@pickle-ui/react': minor
---

**Breaking:** the `Form` controls reject the `value` and `checked` props they ignored (`Form.Checkbox` and `Form.Switch` keep `value`, which they submit). Use `defaultValues` and `form.setValue`.
