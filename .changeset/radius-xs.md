---
'@pickle-ui/core': minor
'@pickle-ui/react': minor
'@pickle-ui/react-native': minor
---

**Breaking:** `rounded-xs` joins the radius scale, at `--radius` minus 6px: 4px by default, where Tailwind's was 2px. `Checkbox` and `CheckboxCards` use it, so their corners follow an app's `--radius`. They stay 4px by default.
