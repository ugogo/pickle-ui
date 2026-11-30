---
'@pickle-ui/react': patch
---

`Tabs.List` keeps a swipe past its end inside the list, and fades the ends past which tabs hide with a new `scroll-fade-x` utility (CSS only, in browsers with scroll-driven animations). `Tabs.Indicator` slides in 180 ms on a stronger ease-out.
