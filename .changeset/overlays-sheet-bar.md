---
'@pickle-ui/core': patch
'@pickle-ui/react': patch
---

`BottomSheet` stops at 672px wide on a large screen (`max-w-none` on its `Content` undoes it), and its grab bar shows in dark mode.
