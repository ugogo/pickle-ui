---
'@pickle-ui/tokens': patch
---

- With Uniwind, `native.css` alone no longer overflows the call stack on `font-sans`, `font-heading` and `font-mono`: text keeps the system font until you set `--font-sans`.
- A `:root { --radius: … }` override now reaches elements inside a nested `.dark`.
- `createTheme` darkens the light theme's `--ring` for pale brand colors, so focus outlines reach 3:1 on white.
