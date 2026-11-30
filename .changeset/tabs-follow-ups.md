---
'@pickle-ui/react': patch
---

`Tabs.List` keeps a swipe past its end inside the list, and fades the ends past which tabs hide (`data-overflow-x-start`, `data-overflow-x-end`). `Tabs.Indicator` slides in 180 ms on a stronger ease-out.
