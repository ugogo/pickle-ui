---
'@pickle-ui/react': minor
---

`base.css` and `styles.css` no longer bring `tw-animate-css`, the `data-open` variant or Radix's `data-state` in `data-closed`, `data-checked` and `data-unchecked`. If your app uses `animate-in` and similar classes, install and import `tw-animate-css` itself.
