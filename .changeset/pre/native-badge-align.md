---
'@pickle-ui/react-native': minor
---

**Breaking:** `Badge` no longer sets its own alignment, so a `Button`, a `Tabs.Tab` or any row centers it. Alone in a column, it stretches as a `Button` does: give it `className="self-start"`.
