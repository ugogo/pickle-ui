---
'@pickle-ui/react': minor
---

`Tabs` takes the styles both packages share from `@pickle-ui/core`.

- **Breaking:** `Tabs.Count` is gone: it was a `Badge` with another name. Use `<Badge size="sm" variant="outline">12</Badge>`.
- `Tabs.Tab` no longer fills with `accent` on hover. In the default theme that color is the tab's own.
