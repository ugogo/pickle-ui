---
'@pickle-ui/react': minor
---

- **Breaking:** `themeToCss` always writes `:root` and `.dark` rules: its `lightSelector` and `darkSelector` options are gone, and so is the `ThemeCssOptions` type. To theme one part of a page, pass `theme.light` or `theme.dark` as the `style` of a wrapper.
- Without a font of its own, an app now gets Tailwind's complete system font stacks, as the README says, instead of a shorter list.
