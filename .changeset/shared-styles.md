---
'@pickle-ui/react': patch
---

A size class on `Checkbox` or `RadioGroup.Item` (`className="size-5"`) now replaces the component's own size. Remove the `focus-ring` utility from `base.css`, which no component used.
