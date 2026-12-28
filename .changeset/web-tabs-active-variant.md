---
'@pickle-ui/react': minor
---

**Breaking:** a plain `bg-*` or `text-*` class on `Tabs.Tab` now restyles the selected tab too, as on React Native. To keep the selected look, add `data-active:bg-primary data-active:text-primary-foreground`.
