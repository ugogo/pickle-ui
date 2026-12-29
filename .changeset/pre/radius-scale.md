---
'@pickle-ui/core': minor
'@pickle-ui/react': minor
'@pickle-ui/react-native': minor
---

**Breaking:** Each step of the radius scale has a value of its own, from `--radius-xs` (4px) to `--radius-2xl` (18px). `--radius` and the `radius` option of `createTheme` are gone: set the steps you need, such as `--radius-lg: 0.75rem`. By default every corner looks the same, and `rounded-xs`, which `Checkbox` uses, is 4px instead of Tailwind's 2px.
