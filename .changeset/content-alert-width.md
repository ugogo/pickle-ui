---
'@pickle-ui/react': minor
---

`Alert` places its action by its own width, not the window's: under the text in a narrow alert, beside it once its content is 24rem wide.

**Breaking:** the grid moved from the root to a `data-slot="alert-content"` element inside it. The icon and the action hold the space beside the text: to change it, pass a margin to them, such as `me-4` to `Alert.Icon`. In a parent that shrinks to its content, give `Alert` a width.
