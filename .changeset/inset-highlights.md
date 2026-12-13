---
'@pickle-ui/react': patch
---

The thin highlight of outline buttons, `Checkbox` and `Group.Text` sits just inside the border instead of on it, like the text fields. It is an inset shadow, no longer a `::before`, so their `::before` is free for your own styles. To remove the highlight, use `inset-shadow-transparent`.

- In a vertical `Group`, every outline button shows its highlight, not only the one at the edge, so the dividers look slightly heavier.
- A pressed outline button has no highlight in dark mode. It kept a fainter one.
- `Checkbox` keeps its shadow with `aria-invalid="false"`.
- `Group.Text` is no longer `position: relative`.
