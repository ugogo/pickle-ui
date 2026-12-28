---
'@pickle-ui/react': minor
---

`Tabs` gets visible feedback and a cleaner switch.

- A tab darkens on hover, with a fade, and on press. It used `accent`, which is the tab's own color in the default theme.
- The selected fill switches at once. It faded, so switching fast left two tabs looking selected.
- The digits of `Tabs.Count` sit closer together.
- **Breaking:** a plain `bg-*` or `text-*` class on `Tabs.Tab` now restyles the selected tab too, as on React Native. To keep the selected look, add `data-active:bg-primary data-active:text-primary-foreground`.
