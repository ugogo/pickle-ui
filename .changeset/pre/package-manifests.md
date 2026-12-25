---
'@pickle-ui/tokens': patch
'@pickle-ui/react': patch
'@pickle-ui/react-native': patch
---

Drop the manifest fields that `exports` already covers: the `import` conditions, and the top-level `style` (with `main` and `types` in `@pickle-ui/tokens`).
