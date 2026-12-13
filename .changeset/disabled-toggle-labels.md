---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

The label of a disabled `Checkbox` or `Switch` is muted, like a disabled `RadioGroup.Item`'s. On the web it never changed; on React Native the `Checkbox` label was faded to 50% instead.
