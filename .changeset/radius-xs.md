---
'@pickle-ui/core': minor
'@pickle-ui/react': minor
'@pickle-ui/react-native': minor
---

**Breaking:** `rounded-xs` joins the radius scale, at `--radius` minus 6px and 4px at most: 4px by default, where Tailwind's was 2px. `Checkbox` and `CheckboxCards` use it, so their corners get sharper with a small `--radius`. They stay 4px by default.
