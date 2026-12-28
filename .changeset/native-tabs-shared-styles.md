---
'@pickle-ui/react-native': minor
---

`Tabs` takes the styles both packages share from `@pickle-ui/core`.

- **Breaking:** `Tabs.Count` is gone: it was a `Badge` with another name. Use `<Badge size="sm" variant="outline">12</Badge>`.
- **Breaking:** `Badge` no longer sets `self-start`, which put it at the top of a row such as a tab. In a column, add `className="self-start"`, or it stretches like a `Button`.
- `Tabs.Tab` no longer fills with `accent` when pressed. In the default theme that color is the tab's own.
