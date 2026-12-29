---
'@pickle-ui/react': minor
---

**Breaking:** the title and the description of `Alert` and `Toast` no longer carry `data-variant="body"` and `data-tone="muted"`: they style themselves, as `Dialog`'s do. Target them with their `data-slot`.
