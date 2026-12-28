---
'@pickle-ui/react-native': minor
---

Add `orientation="vertical"` to `Tabs`, as on the web: the tabs stack in a column.

- `Tabs.Tab` changes its fill when pressed, selected or not. It used `accent`, which is the tab's own color in the default theme, and the selected tab had no pressed look.
- The digits of `Tabs.Count` sit closer together.
- `Tabs.Tab` sets `data-active` and `data-disabled`, as on the web.
