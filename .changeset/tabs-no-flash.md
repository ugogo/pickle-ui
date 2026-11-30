---
'@pickle-ui/react': patch
---

`Tabs` no longer flashes a light label on a light chip, or a dark one on the indicator, while the indicator slides: each label is light exactly where the indicator covers it (`data-sliding` on the list, `data-covered` on the tab).
