---
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

The label of a disabled `Checkbox` or `Switch` is muted, like a disabled `RadioGroup.Item`'s. On the web the two labels carried rules that matched nothing, so they never changed; on React Native the checkbox label was faded to 50% instead.
