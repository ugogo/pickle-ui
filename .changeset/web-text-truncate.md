---
'@pickle-ui/react': patch
---

A truncated `Text`, `Card.Title`, `Card.Description` or `Alert.Description` no longer widens the grid, row or column it sits in. It is now clamped to one line instead of kept on one with `white-space: nowrap`. Inline text, such as `small` and `code`, works as before.
