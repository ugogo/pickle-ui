---
'@pickle-ui/react': patch
---

`Form.Field`'s error message fades in and out as its space opens and closes, so the fields below slide instead of jumping, in browsers with `interpolate-size` and unless the user reduces motion. `Form.Field` is now a flex column instead of a grid.
