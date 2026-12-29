---
'@pickle-ui/react': minor
---

**Breaking:** A loading `Button` keeps its focus and has `aria-busy`. It ignores clicks and still blocks its form, but no longer matches `:disabled`: style it through `data-loading`.
