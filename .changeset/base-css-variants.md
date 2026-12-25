---
'@pickle-ui/react': minor
---

`base.css` and `styles.css` no longer bring `tw-animate-css`, nor the `data-open` variant, which Tailwind has built in. If your app uses `animate-in` and similar classes, install and import `tw-animate-css` itself.

`data-closed`, `data-checked` and `data-unchecked` no longer match a `data-state` attribute. No component here sets one: this only affects your own markup, such as components copied from an older shadcn/ui.
