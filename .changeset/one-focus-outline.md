---
'@pickle-ui/react': patch
---

Keyboard focus looks the same on every component: a 2px outline around its edge, red when the part is invalid. It grows out from the edge in 150ms, unless the user reduces motion, and leaves at once. It replaces the offset ring of buttons and checkboxes, the soft halo of text fields and the hover halo the `Slider` thumb showed on focus, and stays visible in forced-colors mode. `base.css` draws it on every `:focus-visible`, so an app's own focusable elements get it too. Invalid checkboxes, radios and cards no longer show a red halo at rest, only a red border.
