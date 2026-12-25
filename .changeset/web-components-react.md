---
'@pickle-ui/react': patch
---

Fix the web components. What changes for an app:

- Every part built on Base UI applies a `className` function. `cn` takes one too, and then returns a function.
- A disabled or loading `Button` rendered as another element runs no `onClick`.
- `Card.Title` follows `truncate` and `weight`, `Alert.Title` follows `weight`, and `Alert.Description` cuts with an ellipsis.
- `Text` with `truncate` cuts the `small` and `code` variants, and any `span`, at the width of a block parent.
- A `Card` inside a `Card` keeps its own padding.
- `Drawer` opens on the edge `side` names in right-to-left pages.
- `BottomSheet` scrolls to the end of its panel when its top snap point is below 1, and scrolls with a `null` snap point.
- `Group.Separator` moves onto the focused field in vertical and right-to-left groups.
- `Tabs.List` shows the start of a tab wider than itself in right-to-left pages.
- `Tooltip`'s arrow sits on the edge for `side="inline-start"` and `side="inline-end"`.
- F6 outlines the front toast, and the highlighted row of a menu or list has an outline in forced-colors mode.
- With reduced motion, a dialog no longer shrinks when another opens on top.
- `Menu` mutes every icon without a `text-*` class of its own, such as `IconTextColor`.
- `code`, `kbd`, `samp` and `pre` stay monospace in an app that sets no `--font-mono`, and the focus outline follows `--duration-normal`.
