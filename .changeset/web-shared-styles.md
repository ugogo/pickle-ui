---
'@pickle-ui/react': minor
---

`Button` and `Badge` take the styles they share with `@pickle-ui/react-native` from `@pickle-ui/core`.

- **Breaking:** `buttonVariants` and `badgeVariants` are plain functions, so `tv({ extend: buttonVariants })` no longer works. Call them for their classes instead: `buttonVariants({ variant: 'outline', className })`.
- A `Button` pressed without a hover, by touch or keyboard, now fills like a hovered one.
- A `Button` spaces its icon with its padding and gap, not with a negative margin on the icon. What follows the label, such as a `Badge`, sits 2px closer to it, and so does the swatch of `ColorPicker.Trigger` to the edge.
- `ColorPicker.EyeDropper` is square, like the other buttons that hold only an icon.
