---
'@pickle-ui/react': minor
---

`Alert` places its action by its own width, not the window's: under the text in a narrow alert, beside it once its content is 24rem wide.

**Breaking:** the grid moved from the root to a `data-slot="alert-content"` element inside it. A `className` that set columns or a gap on `Alert` now targets that element: `*:data-[slot=alert-content]:gap-x-4`. In a parent that shrinks to its content, give `Alert` a width.
