---
'@pickle-ui/react': minor
---

**Breaking:** `Tabs.Indicator` is removed. Its sliding fill and each tab's own colours ran on two clocks, so fast clicks flashed a label on the wrong fill. The active tab now fills itself (`data-active`).
