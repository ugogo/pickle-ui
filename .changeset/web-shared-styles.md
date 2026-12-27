---
'@pickle-ui/react': minor
---

`Button` and `Badge` take the styles they share with `@pickle-ui/react-native` from `@pickle-ui/core`.

- **Breaking:** `buttonVariants` and `badgeVariants` are gone. Render the element through the component instead: `<Button render={<a href="/docs" />} variant="outline">`.
- **Breaking:** a `Badge` rendered as a link or a button no longer has a hover, a pointer cursor, a disabled look or a 44px touch area of its own. Use a `Button` for an action, or add the classes yourself.
- A `Button` pressed without a hover, by touch or keyboard, now fills like a hovered one.
- A `Button` icon sits 2px further from the label, on the button's own gap. The swatch of `ColorPicker.Trigger` sits 2px closer to the edge.
- The loading spinner of an `outline-destructive` `Button` takes the label's color, like the other variants'.
- `ColorPicker.EyeDropper` is square, like the other buttons that hold only an icon.
