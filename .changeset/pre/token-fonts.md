---
'@pickle-ui/tokens': patch
---

`font-sans` and `font-mono` fall back to system stacks until the app declares `--font-sans` or `--font-mono`, instead of inheriting the surrounding font. Remove the unused `--animate-skeleton`.
