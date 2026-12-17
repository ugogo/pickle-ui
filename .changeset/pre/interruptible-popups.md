---
'@pickle-ui/react': patch
---

Popups (`Menu`, `Popover`, `Select`, `Autocomplete`, `Tooltip`) and dialogs (`Dialog`, `AlertDialog`) open and close with transitions on a strong ease-out curve, so closing one while it opens turns it back from where it is, and they close faster than they open. Popups no longer slide, and skip their animation when Base UI marks it instant (a tooltip right after another, a menu closed from the keyboard). `Button` and `Tabs` press on the same curve.
